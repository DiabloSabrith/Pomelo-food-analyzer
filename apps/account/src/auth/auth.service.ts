import { RefreshToken, RefreshTokenEntity } from "@account/auth/entities/refresh-token.entity";
import { DeviceInfo } from "@account/auth/helpers/get-device-info";
import {
    JwtRefreshPayload,
    OAuthPayload,
    JwtPayload,
    JwtPasswordResetInterface,
    JwtEmailConfirmPayload
} from "@account/auth/interfaces";
import { GuestRepository, RefreshTokenRepository } from "@account/auth/repositories";
import {
    getJwtConfig,
    getEmailConfirmationConfig,
    getJwtPasswordResetConfig,
    getJwtRefreshConfig
} from "@account/configs";
import { EventsService } from "@account/events/events.service";
import { AccountEntity } from "@account/user/entities/account.entity";
import { UserEntity } from "@account/user/entities/user.entity";
import { UserRepository } from "@account/user/repositories/user.repository";
import {
    AccountAuthGuest,
    AccountLogin,
    AccountRegister,
    AccountSendResetPassword,
    AccountSendEmailConfirmation
} from "@app/contracts";
import { User } from "@app/interfaces";
import { MailService } from "@app/mail";
import {
    BadRequestException,
    ConflictException,
    Injectable,
    NotFoundException,
    UnauthorizedException
} from '@nestjs/common';
import { ConfigService } from "@nestjs/config";
import { JwtService } from '@nestjs/jwt';
import { Cron, CronExpression } from "@nestjs/schedule";
import { CookieOptions, Response } from "express";

@Injectable()
export class AuthService {
    private readonly isProduction: boolean;

    constructor(
        private readonly userRepository: UserRepository,
        private readonly refreshTokenRepository: RefreshTokenRepository,
        private readonly guestRepository: GuestRepository,
        private readonly configService: ConfigService,
        private readonly jwtService: JwtService,
        private readonly mailService: MailService,
        private readonly eventsService: EventsService,
    ) {
        this.isProduction = this.configService.get('NODE_ENV') === 'production';
    }

    /**
     * Validate email + password for LocalStrategy.
     */
    async validateUserByLocal({ email, password }: AccountLogin.Request): Promise<User> {
        const user = await this.userRepository.findOneByEmail(email);
        if (!user) throw new UnauthorizedException('Неверный логин или пароль');

        const userEntity = new UserEntity(user);
        const isPasswordCorrect = await userEntity.validatePassword(password);

        if (!isPasswordCorrect) throw new UnauthorizedException('Неверный логин или пароль');

        return userEntity;
    }

    /**
     * Validate jwt for JwtStrategy.
     */
    async validateUserByJwt(payload: JwtPayload): Promise<User> {
        const user = await this.userRepository.findOneById(payload.sub);

        if (!user) throw new UnauthorizedException('Пользователь не найден');

        // Access token has a version that can be updated,
        // for example after password reset,
        // then all access tokens for all this user's sessions
        // must be immediately revoked
        if (user.tokenVersion !== payload.version) {
            throw new UnauthorizedException('Access_token устарел');
        }

        return user;
    }

    /**
     * Validate socialProfile for GoogleStrategy and other providers.
     * Login or register using social profile.
     * - If user with providerId exists, log in.
     * - If user with same email exists, update provider info.
     * - Otherwise, create new user.
     */
    async validateUserByOAuth({
        provider,
        providerId,
        email,
        name,
        avatar,
        guestId,
    }: OAuthPayload): Promise<User> {
        // Try to find user by provider
        let user = await this.userRepository.findOneByProvider(provider, providerId);

        if (!user) {
            // Try to find user by email
            // for cases when user has already got account with the same email.
            user = await this.userRepository.findOneByEmail(email);

            if (user) {
                // Link provider to existing user
                const userEntity = new UserEntity(user).setProvider(provider, providerId);
                if (!userEntity.emailConfirmedAt) userEntity.emailConfirmedAt = new Date();
                await this.userRepository.update(userEntity);
            } else {
                // Create new user
                user = await this.userRepository.create(new UserEntity({
                    email,
                    password        : '',
                    originGuestId   : guestId,
                    account         : new AccountEntity({
                        name  : name || undefined,
                        avatar: avatar || undefined,
                    }),
                    provider        : provider,
                    providerId      : providerId,
                    emailConfirmedAt: new Date(),
                    createdAt       : new Date(),
                    updatedAt       : new Date(),
                }));


            }
        }

        return user;
    }

    /**
     * Validate refreshToken for JwtRefreshStrategy.
     */
    async validateUserByRefreshToken(
        token: string,
        userId: string,
    ): Promise<(User & { refreshToken: RefreshToken })> {
        // Hash refreshToken to find it in db
        const { hashedToken } = new RefreshTokenEntity({}).setToken(
            token,
            getJwtRefreshConfig(this.configService).secret
        );

        const existRefreshToken = await this.refreshTokenRepository.findTokenByHashedToken(hashedToken,);
        if (!existRefreshToken || existRefreshToken.userId !== userId)
            throw new UnauthorizedException('Refresh_token устарел');

        const user = await this.userRepository.findOneById(existRefreshToken.userId);
        if (!user) throw new NotFoundException('Пользователь не найден');

        // If user.accessTokenVersion changes
        // immediately revoke all user's tokens
        if (user.tokenVersion !== this.jwtService.decode(token).version)
            throw new UnauthorizedException('Refresh_token устарел');

        return {
            ...user,
            refreshToken: existRefreshToken,
        }
    }

    /**
     * Create new user in db.
     * - Ensure that user with the same email does not exist.
     * - Generate password hash.
     * - Generate jwt access_token and refresh_token.
     */
    async register(
        {
            email,
            password,
            guestId,
            ...deviceInfo
        }:
            AccountRegister.Request &
            { guestId?: string } &
            DeviceInfo,
        res: Response,
    ): Promise<AccountRegister.Response> {
        const exists = await this.userRepository.findOneByEmail(email);
        if (exists) throw new ConflictException('Пользователь с таким email уже существует');

        const userEntity = await new UserEntity({
            email,
            password     : '',
            provider     : 'email',
            providerId   : email,
            originGuestId: guestId,
            createdAt    : new Date(),
            updatedAt    : new Date(),
        }).setPassword(password);

        const newUser = await this.userRepository.create(userEntity);

        await this.sendEmailConfirmation(newUser);

        this.eventsService.emitUserCreatedEvent(newUser.id, newUser.originGuestId);

        return this.login({
            ...deviceInfo,
            user: newUser,
        }, res);
    }

    /**
     * On login:
     * - generate tokens.
     * - save refresh token with device info in DB.
     * - set auth cookies in response.
     */
    async login(
        { user, ...deviceInfo }: { user: User } & DeviceInfo,
        res: Response,
    ): Promise<AccountLogin.Response> {
        const {
                  accessToken,
                  accessExpiresAt,
                  refreshToken,
                  refreshExpiresAt,
              } = this.getTokens(user);

        // Save refresh token in DB
        await this.saveRefreshToken({
            refreshToken,
            userId   : user.id,
            expiresAt: refreshExpiresAt,
            ...deviceInfo
        });

        res.cookie('access_token', accessToken, {
            httpOnly: true,
            secure  : true,
            sameSite: this.isProduction ? 'lax' : 'none',
            path    : '/',
            expires : accessExpiresAt
        });

        res.cookie('refresh_token', refreshToken, {
            httpOnly: true,
            secure  : true,
            sameSite: this.isProduction ? 'lax' : 'none',
            path    : '/',
            expires : refreshExpiresAt,
        });

        return {
            success: true,
            user   : new UserEntity(user).getFullProfile()
        }
    }

    /**
     * Return (and set cookie) the same guestId for the same fingerprint.
     */
    async loginAsGuest(
        { fingerprint, ...deviceInfo }: { fingerprint: string } & DeviceInfo,
        res: Response,
    ): Promise<AccountAuthGuest.Response> {
        const guest = await this.guestRepository.findOrCreateByFingerprint({
            fingerprint,
            ...deviceInfo
        })

        const guestId = guest.id;

        res.cookie('guest_id', guestId, {
            httpOnly: true,
            secure  : true,
            sameSite: this.isProduction ? 'lax' : 'none',
            path    : '/',
            maxAge  : 1000 * 60 * 60 * 24 * 365 * 10
        });

        return {
            success: true,
            guestId
        }
    }

    /**
     * On refresh, revoke the used refresh token, issue a new pair of tokens
     */
    async refresh(
        {
            user,
            oldToken,
            ...deviceInfo
        }: {
            user: User,
            oldToken: RefreshTokenEntity
        } & DeviceInfo,
        res: Response
    ) {
        // Delete the old refresh_token
        await this.refreshTokenRepository.revokeTokenById(oldToken.id);

        // Find user for authentication
        const existUser = await this.userRepository.findOneById(user.id);
        if (!existUser) throw new UnauthorizedException();

        // Standard login
        return this.login({
            user: existUser,
            ...deviceInfo,
        }, res);
    }

    async sendEmailConfirmation(user: User): Promise<AccountSendEmailConfirmation.Response> {
        if (user.emailConfirmedAt) throw new BadRequestException('Почта уже подтверждена')

        const config = getEmailConfirmationConfig(this.configService)
        const payload: JwtEmailConfirmPayload = { sub: user.id };
        const token = this.jwtService.sign(payload, {
            secret   : config.secret,
            expiresIn: '1d',
        });
        const confirmUrl = config.confirmUrl + '?token=' + token;

        await this.mailService.sendConfirmEmail(user.email, confirmUrl);

        return {
            success: true
        }
    }

    async confirmEmail(token: string): Promise<string> {
        if (!token) throw new BadRequestException('token is not provided')

        let payload: JwtEmailConfirmPayload;

        try {
            const config = getEmailConfirmationConfig(this.configService)
            payload = this.jwtService.verify(token, {
                secret: config.secret,
            });
        } catch (e) {
            throw new UnauthorizedException('Неверный или просроченный токен');
        }

        const user = await this.userRepository.findOneById(payload.sub);
        if (!user) throw new NotFoundException('Такой пользователь не найден');
        const userEntity = new UserEntity(user);

        if (!userEntity.emailConfirmedAt) {
            userEntity.emailConfirmedAt = new Date();
            await this.userRepository.update(userEntity);
            return 'Почта успешно подтверждена';
        } else {
            return 'Почта уже была подтверждена ранее'
        }
    }

    async sendResetPassword(email: string): Promise<AccountSendResetPassword.Response> {
        const user = await this.userRepository.findOneByEmail(email);
        if (!user) throw new BadRequestException('Пользователь с таким email не найден')

        const config = getJwtPasswordResetConfig(this.configService)
        const payload: JwtPasswordResetInterface = { sub: user.id };
        const token = this.jwtService.sign(payload, {
            secret   : config.secret,
            expiresIn: '30m',
        });
        const resetUrl = config.resetUrl + '?token=' + token;

        await this.mailService.sendResetPassword(user.email, resetUrl);

        return {
            success: true
        }
    }

    async resetPassword(token: string, newPassword: string): Promise<string> {
        if (!token) throw new BadRequestException('token is not provided')

        let payload: JwtPasswordResetInterface;

        // Check if token is correct
        try {
            const config = getJwtPasswordResetConfig(this.configService)
            payload = this.jwtService.verify(token, {
                secret: config.secret,
            });
        } catch (e) {
            throw new UnauthorizedException('Неверный или просроченный токен');
        }

        // Find user for password reset
        const user = await this.userRepository.findOneById(payload.sub);
        if (!user) throw new NotFoundException('Такой пользователь не найден');
        const userEntity = new UserEntity(user);

        userEntity.incrementTokenVersion(); // Increment token version to revoke all jwt tokens
        await userEntity.setPassword(newPassword)
        await this.userRepository.update(userEntity);

        await this.revokeAllRefreshTokens(userEntity.id);

        return 'Пароль успешно изменен';
    }

    async logout(res: Response) {
        const options: CookieOptions = {
            httpOnly: true,
            secure  : true,
            sameSite: this.isProduction ? 'lax' : 'none',
            path    : '/',
        };

        res.clearCookie('access_token', options);
        res.clearCookie('refresh_token', options);

        return {
            success: true,
        }
    }

    /**
     * Delete all user's refresh tokens.
     * @param userId
     */
    async revokeAllRefreshTokens(userId: string) {
        await this.refreshTokenRepository.revokeAllForUser(userId);
    }

    /**
     * Generate access_token and refresh_token for user object.
     * @param user
     */
    getTokens(user: User): {
        accessToken: string;
        accessExpiresAt: Date;
        refreshToken: string;
        refreshExpiresAt: Date;
    } {
        // Access token
        const payload: JwtPayload = {
            sub    : user.id,
            email  : user.email,
            version: user.tokenVersion
        };

        const accessToken = this.jwtService.sign(payload, {
            secret   : getJwtConfig(this.configService).secret,
            expiresIn: getJwtConfig(this.configService).expiration,
        });
        const accessDecoded: JwtPayload = this.jwtService.decode(accessToken);
        const accessExpiresAt = new Date((accessDecoded.exp ?? 0) * 1000);

        // Refresh token
        const refreshPayload: JwtRefreshPayload = {
            sub    : user.id,
            email  : user.email,
            version: user.tokenVersion
        };
        const refreshToken = this.jwtService.sign(refreshPayload, {
            secret   : getJwtRefreshConfig(this.configService).secret,
            expiresIn: getJwtRefreshConfig(this.configService).expiration,
        });
        const refreshDecoded: JwtRefreshPayload = this.jwtService.decode(refreshToken);
        const refreshExpiresAt = new Date((refreshDecoded.exp ?? 0) * 1000);

        return {
            accessToken,
            accessExpiresAt,
            refreshToken,
            refreshExpiresAt,
        };
    }

    /**
     * Save refresh token with device info in DB.
     */
    async saveRefreshToken({
        refreshToken,
        userId,
        expiresAt,
        userAgent,
        device,
        ip,
    }: {
        refreshToken: string;
        userId: string;
        expiresAt: Date;
        userAgent?: string;
        device?: string;
        ip?: string;
    }) {
        // Create entity and create a hash of refresh token
        const refreshTokenEntity = new RefreshTokenEntity({
            userId,
            userAgent,
            device,
            ip,
            expiresAt,
        }).setToken(
            refreshToken,
            getJwtRefreshConfig(this.configService).secret
        );

        // Save refresh_token to db with additional device info
        await this.refreshTokenRepository.saveToken(refreshTokenEntity);
    }

    /**
     * Every day clean database from expired refresh tokens
     */
    @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
    async revokeExpiredTokens() {
        const count = await this.refreshTokenRepository.revokeExpiredTokens();
        console.log(`Revoked ${count} expired refresh tokens`);
    }
}
