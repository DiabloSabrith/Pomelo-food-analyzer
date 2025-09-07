import { api } from "@/shared/api/api-instanse";
import {
    AccountAuthGuest,
    AccountCurrentUser,
    AccountGoogleAuth,
    AccountLogin,
    AccountLogout,
    AccountRefresh,
    AccountRegister
} from "@app/contracts";

export const authApi = {
    getCurrentUser: async () => {
        try {
            const result = await api.post<AccountCurrentUser.Response>(
                AccountCurrentUser.path
            );

            return result.data;
        } catch (error) {
            return null;
        }
    },
    authGuest: async (dto: AccountAuthGuest.Request) => {
        const result = await api.post<AccountAuthGuest.Response>(
            AccountAuthGuest.path,
            dto
        );
        return result.data;
    },
    login: async (dto: AccountLogin.Request) => {
        const result = await api.post<AccountLogin.Response>(
            AccountLogin.path,
            dto
        );
        return result.data;
    },
    googleAuth: async () => {
        const result = await api.get<AccountGoogleAuth.Response>(AccountGoogleAuth.path);
        return result.data;
    },
    register: async (dto: AccountRegister.Request) => {
        const result = await api.post<AccountRegister.Response>(
            AccountRegister.path,
            dto
        );
        return result.data;
    },
    refresh: async () => {
        const result = await api.get<AccountRefresh.Response>(AccountRefresh.path);
        return result.data;
    },
    logout: async () => {
        const result = await api.get<AccountLogout.Response>(AccountLogout.path);
        return result.data;
    },

}
