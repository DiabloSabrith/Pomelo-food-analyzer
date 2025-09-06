import { api } from "@/shared/api/api-instanse";
import { AccountLogin, AccountRegister, AccountValidate } from "@app/contracts";

export const authApi = {
    login: async (dto: AccountLogin.Request) => {
        const result = await api.post<AccountLogin.Response>(AccountLogin.path, dto);
        return result.data;
    },
    register: async (dto: AccountRegister.Request) => {
        const result = await api.post<AccountRegister.Response>(AccountRegister.path, dto);
        return result.data;
    },
    validate: async (dto: AccountValidate.Request) => {
        const result = await api.post<AccountValidate.Response>(AccountValidate.path, dto);
        return result.data;
    }
}
