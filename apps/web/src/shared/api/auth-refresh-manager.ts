import { isServer } from "@/shared/lib/utils";
import { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { redirect } from "next/navigation";

export interface ExtendedAxiosRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
    _queued?: boolean;
}

interface QueueItem {
    resolve: (value?: unknown) => void;
    reject: (reason?: unknown) => void;
}

/**
 * Jwt token auto refresh manager with request queue.
 */
class AuthRefreshManager {
    private isRefreshing = false;
    private failedQueue: QueueItem[] = [];

    private processQueue(error: Error | null = null): void {
        this.failedQueue.forEach(promise => {
            if (error) {
                promise.reject(error);
            } else {
                promise.resolve();
            }
        });
        this.failedQueue = [];
    }

    public async handleUnauthorized(
        error: AxiosError,
        instance: AxiosInstance
    ): Promise<any> {
        const originalRequest = error.config as ExtendedAxiosRequestConfig;

        // Don't do refresh on server
        if (isServer) {
            return Promise.reject(error);
        }

        if (!originalRequest) {
            return Promise.reject(error);
        }

        // Skip retry for login endpoint to avoid infinite loop
        const blacklist = ['/auth/refresh', '/auth/login', '/auth/register', '/auth/google'];
        if (blacklist.some(endpoint => originalRequest.url?.includes(endpoint))) {
            return Promise.reject(error);
        }

        // Already retried - reject
        if (originalRequest._retry) {
            return Promise.reject(error);
        }

        // If refresh is in progress, queue the request
        if (this.isRefreshing) {
            return new Promise((resolve, reject) => {
                this.failedQueue.push({
                    resolve: () => {
                        originalRequest._queued = true;
                        resolve(instance(originalRequest));
                    },
                    reject
                });
            });
        }

        originalRequest._retry = true;
        this.isRefreshing = true;

        try {
            await instance.post('/auth/refresh', null, {
                timeout: 10000,
                _retry: true
            } as ExtendedAxiosRequestConfig);

            this.processQueue();
            return instance(originalRequest);
        } catch (refreshError) {
            this.processQueue(refreshError as Error);

            // Only redirect on client side
            if (!isServer) {
                // redirect(ROUTES.AUTH_LOGIN)
                // window.location.href = ROUTES.AUTH_LOGIN;
            }

            return Promise.reject(refreshError);
        } finally {
            this.isRefreshing = false;
        }
    }
}

export const refreshManager = new AuthRefreshManager();