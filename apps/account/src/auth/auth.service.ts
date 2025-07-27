import { UserEntity } from "@account/user/user.entity";
import { UserRepository } from "@account/user/user.repository";
import { AccountLogin, AccountRegister } from "@app/contracts";
import { User } from "@app/interfaces";
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly jwtService: JwtService
    ) {}

    private async generateJwtToken(user: User): Promise<string> {
        return this.jwtService.signAsync({
            sub: user.id,
            email: user.email,
            provider: user.provider,
            providerId: user.providerId,
        });
    }

    async validateToken(token: string): Promise<User | null> {
        try {
            const payload = this.jwtService.verify(token);
            const user = await this.userRepository.findOneById(payload.sub);
            return user ?? null;
        } catch {
            return null;
        }
    }

    /**
     * Create new user in db.
     * - Ensure that user with the same email does not exist.
     * - Generate password hash.
     *
     * @param email
     * @param password
     * @param displayName
     */
    async register(
        { email, password }: AccountRegister.Request
    ): Promise<AccountRegister.Response> {
        const exists = await this.userRepository.findOneByEmail(email);
        if (exists) throw new Error('Пользователь с таким email уже существует');

        const userEntity = await new UserEntity({
            email,
            password: '',
            provider: 'email',
            providerId: null,
            accountId: undefined,
            createdAt: new Date(),
            updatedAt: new Date(),
        }).setPassword(password);

        const newUser = await this.userRepository.create(userEntity);

        const access_token = await this.generateJwtToken(newUser);
        return { user: newUser, access_token };
    }

    async validateUser({ email, password }: AccountLogin.Request): Promise<User | null> {
        const user = await this.userRepository.findOneByEmail(email);
        if (!user) return null;

        const userEntity = new UserEntity(user);
        const isPasswordCorrect = await userEntity.validatePassword(password);

        if(!isPasswordCorrect) return null;

        return userEntity;
    }

    // async login(dto: AccountLogin.Request): Promise<AccountLogin.Response> {
    //     const user = await this.validateUser(dto);
    //     const access_token = await this.generateJwtToken(user);
    //     return { user, access_token };
    // }

    async login(user: User): Promise<AccountLogin.Response> {
        const payload = { email: user.email, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

    async socialLogin(provider: string, providerId: string, email?: string): Promise<User> {
        const existUser = await this.userRepository.findOneByEmail(email ?? '');
        if (
            existUser &&
            providerId &&
            existUser.provider === provider &&
            existUser.providerId === providerId
        ) return existUser

        const newUser = new UserEntity({
            id: '',
            email: email ?? `${providerId}@${provider}.oauth.local`,
            provider,
            providerId,
        });

        return this.userRepository.create(newUser);
    }
}