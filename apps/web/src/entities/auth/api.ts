import { api } from "@/shared/api/api-instanse";
import {
    AccountAuthGuest,
    AccountConfirm,
    AccountCurrentUser,
    AccountGoogleAuth,
    AccountLogin,
    AccountLogout,
    AccountLogoutAll,
    AccountRefresh,
    AccountRegister,
    AccountResetPassword,
    AccountSendEmailConfirmation,
    AccountSendResetPassword
} from "@app/contracts";

export const authApi = {
    /**
     * Get current authenticated user profile or null.
     */
    getCurrentUser: async () => {
        try {
            const result = await api.get<AccountCurrentUser.Response>(
                AccountCurrentUser.path
            );
            return result.data;
        } catch (error) {
            return null;
        }
    },

    // ===== Authentification ===== //

    /**
     * Authenticate guest user by browser fingerprint.
     */
    authGuest: async (dto: AccountAuthGuest.Request) => {
        const result = await api.post<AccountAuthGuest.Response>(
            AccountAuthGuest.path,
            dto
        );
        return result.data;
    },

    /**
     * Login with email and password.
     */
    login: async (dto: AccountLogin.Request) => {
        const result = await api.post<AccountLogin.Response>(
            AccountLogin.path,
            dto
        );
        return result.data;
    },

    /**
     * Register new user with email and password.
     */
    register: async (dto: AccountRegister.Request) => {
        const result = await api.post<AccountRegister.Response>(
            AccountRegister.path,
            dto
        );
        return result.data;
    },

    /**
     * Authenticate with Google OAuth.
     */
    googleAuth: async () => {
        const result = await api.get<AccountGoogleAuth.Response>(
            AccountGoogleAuth.path
        );
        return result.data;
    },

    // ===== Manage Sessions ===== //

    /**
     * Refresh access token.
     */
    refresh: async () => {
        try {
            const result = await api.post<AccountRefresh.Response>(
                AccountRefresh.path
            );
            return result.data;
        } catch (error) {
            return null;
        }
    },

    /**
     * Logout from current device.
     */
    logout: async () => {
        const result = await api.get<AccountLogout.Response>(
            AccountLogout.path
        );
        return result.data;
    },

    /**
     * Logout from all devices.
     */
    logoutAll: async () => {
        const result = await api.get<AccountLogoutAll.Response>(
            AccountLogoutAll.path
        );
        return result.data;
    },

    // ===== Email verification =====

    /**
     * Send email confirmation to current user.
     */
    sendEmailConfirmation: async () => {
        const result = await api.post<AccountSendEmailConfirmation.Response>(
            AccountSendEmailConfirmation.path
        );
        return result.data;
    },

    /**
     * Confirm email address with confirmation token.
     * Token in query parameters.
     */
    confirm: async () => {
        const result = await api.post<AccountConfirm.Response>(
            AccountConfirm.path
        );
        return result.data;
    },

    // ===== Password reset =====

    /**
     * Send reset password email to specified email address.
     */
    sendResetPassword: async (dto: AccountSendResetPassword.Request) => {
        const result = await api.post<AccountSendResetPassword.Response>(
            AccountSendResetPassword.path,
            dto
        );
        return result.data;
    },

    /**
     * Reset password with token and new password.
     */
    resetPassword: async (dto: AccountResetPassword.Request) => {
        const result = await api.post<AccountResetPassword.Response>(
            AccountResetPassword.path,
            dto
        );
        return result.data;
    },
}
