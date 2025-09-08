import { isServer } from "@/shared/lib/utils";
import { microserviceUrls } from "@shared/config/src/microservice-urls";
import axios, { AxiosInstance } from "axios";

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


// axiosInstance.interceptors.response.use(
//     (response) => response.data,
//     (error) => {
//         const message = error.response?.data?.message || error.message || "API request failed";
//         return Promise.reject(new Error(message));
//     }
// );