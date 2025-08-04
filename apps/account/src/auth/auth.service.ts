import { RefreshToken, RefreshTokenEntity } from "@account/auth/entities/refresh-token.entity";
import { DeviceInfo } from "@account/auth/helpers/get-device-info";
import { RefreshTokenRepository } from "@account/auth/repositories/refresh-token.repository";
import { JwtPayload } from "@account/auth/types/jwt-payload.interface";
import { JwtRefreshPayload } from "@account/auth/types/jwt-refresh-payload.interface";
import { OAuthPayload } from "@account/auth/types/oauth-payload.interface";
import { getJwtRefreshConfig } from "@account/configs/jwt-refresh.config";
import { getJwtConfig } from "@account/configs/jwt.config";
import { PrismaService } from "@account/database/prisma.service";
import { UserEntity } from "@account/user/entities/user.entity";
import { UserRepository } from "@account/user/repositories/user.repository";
import { AccountLogin, AccountRegister } from "@app/contracts";
import { User } from "@app/interfaces";
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from "@nestjs/config";
import { JwtService } from '@nestjs/jwt';
import { Cron, CronExpression } from "@nestjs/schedule";

type AddProperty<T, K extends string, V> = T & { [P in K]: V }

@Injectable()
export class AuthService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly refreshTokenRepository: RefreshTokenRepository,
        private readonly configService: ConfigService,
        private readonly jwtService: JwtService,
        private readonly prismaService: PrismaService,
    ) {
    }

    /**
     * Validate email + password for LocalStrategy.
     */
    async validateUserByLocal({ email, password }: AccountLogin.Request): Promise<User | null> {
        const user = await this.userRepository.findOneByEmail(email);
        if (!user) return null;

        const userEntity = new UserEntity(user);
        const isPasswordCorrect = await userEntity.validatePassword(password);

        if (!isPasswordCorrect) return null;

        return userEntity;
    }

    /**
     * Validate jwt for JwtStrategy.
     */
    async validateUserByJwt(payload: JwtPayload): Promise<User | null> {
        const user = await this.userRepository.findOneById(payload.sub);

        if (!user) return null;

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
    }: OAuthPayload): Promise<User | null> {
        // Try to find user by provider
        let user = await this.userRepository.findOneByProvider(provider, providerId);

        if (!user) {
            // Try to find user by email
            // for cases when user has already got account with the same email.
            user = await this.userRepository.findOneByEmail(email);

            if (user) {
                // Link provider to existing user
                const userEntity = new UserEntity(user).setProvider(provider, providerId);
                await this.userRepository.update(userEntity);
            } else {
                // Create new user
                user = await this.userRepository.create(new UserEntity({
                    email,
                    password  : '',
                    provider  : provider,
                    providerId: providerId,
                    createdAt : new Date(),
                    updatedAt : new Date(),
                }));

                // TODO: Save name and avatar for social login
            }
        }

        return user;
    }

    /**
     * Validate refreshToken for JwtRefreshStrategy.
     */
    async validateUserByRefreshToken(
        token: string,
        userId: string
    ): Promise<(User & { refreshToken: RefreshToken }) | null> {
        // Hash refreshToken to find it in db
        const { hashedToken } = new RefreshTokenEntity({}).setToken(
            token,
            getJwtRefreshConfig(this.configService).secret
        );

        const existRefreshToken = await this.refreshTokenRepository.findTokenByHashedToken(hashedToken,);

        if (!existRefreshToken || existRefreshToken.userId !== userId) return null;

        const user = await this.userRepository.findOneById(existRefreshToken.userId);
        if (!user) return null;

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
            ...deviceInfo
        }: AccountRegister.Request & DeviceInfo,
    ): Promise<AccountRegister.Response> {
        const exists = await this.userRepository.findOneByEmail(email);
        if (exists) throw new ConflictException('Пользователь с таким email уже существует');

        const userEntity = await new UserEntity({
            email,
            password  : '',
            provider  : 'email',
            providerId: email,
            createdAt : new Date(),
            updatedAt : new Date(),
        }).setPassword(password);

        const newUser = await this.userRepository.create(userEntity);

        return this.login({
            user: newUser,
            ...deviceInfo
        });
    }

    /**
     * On login: generate tokens and save refresh token with device info in DB.
     */
    async login(
        { user, ...deviceInfo }: { user: User } & DeviceInfo,
    ): Promise<AccountLogin.Response> {
        const tokens = this.getTokens(user);

        // Extract expiration date
        const accessDecoded: JwtPayload = this.jwtService.decode(tokens.access_token);
        const refreshDecoded: JwtRefreshPayload = this.jwtService.decode(tokens.refresh_token);
        const expiresAt = new Date((refreshDecoded.exp ?? 0) * 1000);

        // Save refresh token in DB
        await this.saveRefreshToken({
            refreshToken: tokens.refresh_token,
            userId      : user.id,
            expiresAt,
            ...deviceInfo
        });

        return {
            access_token: tokens.access_token,
            access_token_expires_in: (accessDecoded.exp ?? 0) * 1000,
            refresh_token: tokens.refresh_token,
            refresh_token_expires_in: (refreshDecoded.exp  ?? 0) * 1000,
        };
    }

    /**
     * On refresh, revoke the used refresh token, issue a new pair of tokens
     */
    async refresh({
        user,
        oldToken,
        ...deviceInfo
    }: {
        user: User,
        oldToken: RefreshTokenEntity
    } & DeviceInfo) {
        // Delete the old refresh_token
        await this.refreshTokenRepository.revokeTokenById(oldToken.id);

        // Find user for authentication
        const existUser = await this.userRepository.findOneById(user.id);
        if (!existUser) throw new UnauthorizedException();

        // Standard login
        return this.login({
            user: existUser,
            ...deviceInfo,
        });
    }

    /**
     * On logout, revoke the used refresh token
     */
    async logout(token: string) {
        const { hashedToken } = new RefreshTokenEntity({}).setToken(
            token,
            getJwtRefreshConfig(this.configService).secret
        );

        await this.refreshTokenRepository.revokeToken(hashedToken);
    }

    /**
     * Delete all user's refresh tokens (logout all sessions).
     * @param userId
     */
    async logoutAll(userId: string) {
        await this.refreshTokenRepository.revokeAllForUser(userId);
    }

    /**
     * Generate access_token and refresh_token for user object.
     * @param user
     */
    getTokens(user: User): {
        access_token: string;
        refresh_token: string
    } {
        const payload: JwtPayload = { email: user.email, sub: user.id };
        const accessToken = this.jwtService.sign(payload, {
            secret   : getJwtConfig(this.configService).secret,
            expiresIn: getJwtConfig(this.configService).expiration,
        });

        const refreshPayload: JwtRefreshPayload = { email: user.email, sub: user.id };
        const refreshToken = this.jwtService.sign(refreshPayload, {
            secret   : getJwtRefreshConfig(this.configService).secret,
            expiresIn: getJwtRefreshConfig(this.configService).expiration,
        });

        return {
            access_token : accessToken,
            refresh_token: refreshToken,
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


    // async socialLogin(provider: string, providerId: string, email?: string): Promise<User> {
    //     const existUser = await this.userRepository.findOneByEmail(email ?? '');
    //     if (
    //         existUser &&
    //         providerId &&
    //         existUser.provider === provider &&
    //         existUser.providerId === providerId
    //     ) return existUser
    //
    //     const newUser = new UserEntity({
    //         id   : '',
    //         email: email ?? `${providerId}@${provider}.oauth.local`,
    //         provider,
    //         providerId,
    //     });
    //
    //     return this.userRepository.create(newUser);
    // }

    /**
     * Every day clean database from expired refresh tokens
     */
    @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
    async revokeExpiredTokens() {
        const count = await this.refreshTokenRepository.revokeExpiredTokens();
        console.log(`Revoked ${count} expired refresh tokens`);
    }
}