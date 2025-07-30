import { RefreshTokenEntity } from "@account/auth/entities/refresh-token.entity";
import { DeviceInfo } from "@account/auth/helpers/get-device-info";
import { RefreshTokenRepository } from "@account/auth/refresh-token.repository";
import { JwtPayload } from "@account/auth/types/jwt-payload.interface";
import { getJwtConfig } from "@account/configs/jwt.config";
import { PrismaService } from "@account/database/prisma.service";
import { UserEntity } from "@account/user/entities/user.entity";
import { UserRepository } from "@account/user/user.repository";
import { AccountLogin, AccountRegister } from "@app/contracts";
import { User } from "@app/interfaces";
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from "@nestjs/config";
import { JwtService } from '@nestjs/jwt';
import { Cron } from "@nestjs/schedule";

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
     * Validate email + password pair for LocalStrategy.
     */
    async validateUserByLocal({ email, password }: AccountLogin.Request): Promise<User | null> {
        const user = await this.userRepository.findOneByEmail(email);
        if (!user) return null;

        const userEntity = new UserEntity(user);
        const isPasswordCorrect = await userEntity.validatePassword(password);

        if (!isPasswordCorrect) return null;

        return userEntity;
    }

    async validateUserByJwt(payload: JwtPayload) {
        return { userId: payload.sub, email: payload.email };
    }

    /**
     * Validate refreshToken for JwtRefreshStrategy.
     */
    async validateUserByRefreshToken(
        refreshToken: string,
        userId: string
    ) {
        // Hash refreshToken to find it in db
        const { hashedToken } = new RefreshTokenEntity({}).setToken(
            refreshToken,
            getJwtConfig(this.configService).secretRefresh
        );

        const existRefreshToken = await this.refreshTokenRepository.findTokenByHashedToken(
            hashedToken,
        );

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
        { email, password, ...deviceInfo }: AccountRegister.Request & DeviceInfo,
    ): Promise<AccountRegister.Response> {
        const exists = await this.userRepository.findOneByEmail(email);
        if (exists) throw new ConflictException('Пользователь с таким email уже существует');

        const userEntity = await new UserEntity({
            email,
            password  : '',
            provider  : 'email',
            providerId: null,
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
    async login({
        user,
        ...deviceInfo
    }: { user: User } & DeviceInfo): Promise<AccountLogin.Response> {
        const tokens = this.getTokens(user);

        // Extract expiration date
        const decoded: any = this.jwtService.decode(tokens.refresh_token);
        const expiresAt = new Date(decoded.exp * 1000);

        // Save refresh token in DB
        await this.saveRefreshToken({
            refreshToken: tokens.refresh_token,
            userId      : user.id,
            expiresAt,
            ...deviceInfo
        });

        return tokens;
    }

    /**
     * On refresh, revoke the used refresh token, issue a new pair
     */
    async refresh({
        user,
        oldToken,
        ...deviceInfo
    }: {
        user: User,
        oldToken: RefreshTokenEntity
    } & DeviceInfo) {
        // Delete old refresh_token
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

    // Optional: logout -> revoke refresh token
    async logout(token: string) {
        await this.refreshTokenRepository.revokeToken(token);
    }

    getTokens(user: User): { access_token: string; refresh_token: string } {
        const payload = { email: user.email, sub: user.id };
        const accessToken = this.jwtService.sign(payload, {
            secret   : getJwtConfig(this.configService).secret,
            expiresIn: getJwtConfig(this.configService).expiration,
        });

        const refreshToken = this.jwtService.sign(payload, {
            secret   : getJwtConfig(this.configService).secretRefresh,
            expiresIn: getJwtConfig(this.configService).expirationRefresh,
        });

        return {
            access_token : accessToken,
            refresh_token: refreshToken,
        };
    }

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
            getJwtConfig(this.configService).secretRefresh
        );

        // Save refresh_token to db with additional device info
        await this.refreshTokenRepository.saveToken(refreshTokenEntity);
    }

    // Удалить refresh токен по id
    async removeRefreshToken(tokenId: string) {
        await this.prismaService.refreshToken.delete({ where: { id: tokenId } });
    }

    // Удалить все refresh токены пользователя (logout со всех сессий)
    async removeAllRefreshTokensForUser(userId: string) {
        await this.prismaService.refreshToken.deleteMany({ where: { userId } });
    }


    // private async generateJwtToken(user: User): Promise<string> {
    //     return this.jwtService.signAsync({
    //         sub: user.id,
    //         email: user.email,
    //         provider: user.provider,
    //         providerId: user.providerId,
    //     });
    // }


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

    // @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
    @Cron('* * * * *')
    async handleCron() {
        const count = await this.refreshTokenRepository.revokeExpiredTokens();
        console.log(`Revoked ${count} expired refresh tokens`);
    }
}