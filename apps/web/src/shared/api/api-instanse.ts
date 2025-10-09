import { refreshManager } from "@/shared/api/auth-refresh-manager";
import { isServer } from "@/shared/lib/utils";
import { microserviceUrls } from "@shared/config/src/microservice-urls";
import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";

// Inside docker use api-gateway:3000 instead of localhost:3000
export const API_BASE_URL = isServer
    ? microserviceUrls.apiGateway
    : process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/**
 * Global axios client
 */
export const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        Accept: "application/json",
    },
    withCredentials: true,
});

// Response interceptor for token refresh
api.interceptors.response.use(
    async response => response,
    async (error: AxiosError) => {
        // Only handle 401 Unauthorized errors
        if (error.response?.status === 401) {
            return refreshManager.handleUnauthorized(error, api);
        }

        return Promise.reject(error);
    }
);

// Request interceptor for adding user's cookies on server side
api.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        if (!isServer) return config;

        // TODO: Вынести в отдельный модуль, чтобы не импортить next/headers динамически в каждом запросе
        const { cookies } = await import('next/headers');
        const cookieString = (await cookies()).toString();
        if (cookieString) config.headers.Cookie = cookieString;

        return config;
    },
    error => Promise.reject(error)
);