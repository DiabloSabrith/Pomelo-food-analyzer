import { authApi } from "@/entities/auth";
import { queryClient } from "@/shared/api/query-client";
import { isServer } from "@/shared/lib/utils";
import { FullUserProfile } from "@app/interfaces";
import { makeAutoObservable, runInAction } from "mobx";

/**
 * In Pomelo, we have auth users and guests.
 * But we need to detect guests strictly, so they can't so easily bypass our limits for guests.
 * So we use fingerprintJS to create guestId on the server.
 * In case if user deletes cookie with guestId, we can easily restore guestId by browser's fingerprint.
 * But keep in mind that fingerprint is not unique and collisions can happen.
 */
export class AuthStore {
    user: FullUserProfile | null = null;

    // Fingerprint <-> guestId
    fingerprint: string | null = null;
    guestId: string | null = null;

    isLoading: boolean = false;
    error: string | null = null;

    constructor(
        initialUser: FullUserProfile | null,
        initialGuestId: string | null
    ) {
        // Load user and guestId on server side component
        this.user = initialUser;
        this.guestId = initialGuestId;
        makeAutoObservable(this);
    }

    isAuth() {
        return !!this.user;
    }

    isGuest() {
        return !this.user;
    }

    setUser(user: FullUserProfile | null) {
        runInAction(() => {
            this.user = user;
        });
    }

    setIsLoading(isLoading: boolean) {
        runInAction(() => {
            this.isLoading = isLoading;
        });
    }

    /**
     * Refetch user on the client side.
     * Used when server got 401 Unauthorized error.
     * Only sets loading state if user was null (prevents hydration mismatch)
     */
    async refetchUser() {
        runInAction(() => {
            this.isLoading = true;
            this.error = null;
        });

        let currentUser;
        try {
            currentUser = (await authApi.getCurrentUser())?.fullUserProfile ?? null;
        } catch (error) {
            currentUser = null
        }

        runInAction(() => {
            this.user = currentUser;
            this.isLoading = false;
        });
    }

    /**
     * CLIENT ONLY function!
     * Fetch guestId using browser fingerprint
     */
    async loadGuestId() {
        if (isServer || this.guestId) return;

        this.error = null;

        try {
            // Get browser fingerprint
            const FingerprintJS = (await import('@fingerprintjs/fingerprintjs')).default;
            const fingerprint = (await (await FingerprintJS.load()).get()).visitorId;

            runInAction(() => {
                this.fingerprint = fingerprint;
            });

            // Get guestId from the server by the fingerprint
            const {guestId} = await authApi.authGuest({fingerprint});

            runInAction(() => {
                this.guestId = guestId;
            });
        } catch (e: any) {
            runInAction(() => {
                this.error = e?.message || "Ошибка гостевой авторизации";
            });
        }
    }

    async logout() {
        this.user = null;
        this.guestId = null;
        queryClient.clear(); // Clear tanstack query cache
        await authApi.logout();
    }

    hasRole(role: string) {
        return this.user?.roles?.includes(role) ?? false;
    }

    hasPermission(permission: string) {
        return this.user?.permissions?.includes(permission) ?? false;
    }

    /**
     * Send request for login. SetUser if success.
     * @param email
     * @param password
     */
    async login({ email, password }: { email: string; password: string }) {
        this.setIsLoading(true);

        try {
            const result = await authApi.login({ email, password });
            this.setUser(result.user);
            return { success: true };
        } catch (error) {
            throw error;
        } finally {
            this.setIsLoading(false);
        }
    }

    /**
     * Send request for register. SetUser if success.
     * @param email
     * @param password
     */
    async register({ email, password }: { email: string; password: string }) {
        this.setIsLoading(true);

        try {
            const result = await authApi.register({ email, password });
            this.setUser(result.user);
            return { success: true };
        } catch (error) {
            throw error;
        } finally {
            this.setIsLoading(false);
        }
    }

}
