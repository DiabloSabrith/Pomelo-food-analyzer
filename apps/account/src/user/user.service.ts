import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
    // constructor(
    //     private readonly userRepository: UserRepository,
    //     private readonly userEventEmitter: UserEventEmitter
    // ) {}
    //
    // public async changeProfile(user: Pick<IUser, 'displayName'>, id: string){
    //     const existedUser = await this.userRepository.findUserById(id);
    //
    //     if (!existedUser) throw new NotFoundError('User not found');
    //
    //     const userEntity = new UserEntity(existedUser).updateProfile(user);
    //
    //     const result = await this.updateUser(userEntity);
    //
    //     return {};
    // }
    //
    // public async buyCourse(
    //     userId: string, 
    //     courseId: string
    // ) {
    //     const existedUser = await this.userRepository.findUserById(userId);
    //     if (!existedUser) throw new NotFoundError('User not found');
    //
    //     const userEntity = new UserEntity(existedUser);
    //     const saga = new BuyCourseSaga(
    //         userEntity,
    //         courseId,
    //         this.rmqService
    //     );
    //
    //     // User was updated
    //     const { user, paymentLink } = await saga.getState().pay();
    //     await this.updateUser(user);
    //
    //     return { paymentLink };
    // }

    /**
     * Update user data using repository.
     * And additionally emit events about changes.
     * @param userEntity
     * @private
     */
    // private updateUser(
    //     userEntity: UserEntity
    // ) {
    //     return Promise.all([
    //         this.userEventEmitter.handle(userEntity),
    //         this.userRepository.updateUser(userEntity)
    //     ]);
    // }
}