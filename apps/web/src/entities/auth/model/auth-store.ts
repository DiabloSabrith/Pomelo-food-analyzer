import { authApi } from "@/entities/auth";
import { queryClient } from "@/shared/api/query-client";
import { FullUserProfile } from "@app/interfaces";
import { makeAutoObservable, runInAction } from "mobx";

export class AuthStore {
    user: FullUserProfile | null = null;
    guestId: string | null = null;
    error: string | null = null;

    constructor(initialUser: FullUserProfile | null) {
        this.user = initialUser; // Load user on server side component
        makeAutoObservable(this);
    }

    isAuth() {
        return !!this.user;
    }

    isGuest() {
        return !this.user && !!this.guestId;
    }

    login(user: FullUserProfile) {
        this.user = user;
    }

    /**
     * CLIENT ONLY function!
     * Fetch guestId using browser fingerprint
     */
    async loadGuestId() {
        if (typeof window === "undefined" || this.isAuth() || this.guestId) {
            console.log('condition')
            return;
        }

        this.error = null;

        try {
            // Get browser fingerprint
            const FingerprintJS = (await import('@fingerprintjs/fingerprintjs')).default;
            const fingerprint = (await (await FingerprintJS.load()).get()).visitorId;
            console.log(fingerprint)

            // Get guestId by fingerprint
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

    async refetchUser() {
        const {fullUserProfile} = await authApi.getCurrentUser();

        runInAction(() => {
            this.user = fullUserProfile;
        });
    }
}
