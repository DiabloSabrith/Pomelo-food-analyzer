import { capitalize } from "@/shared/lib/strings";
import { AxiosError, isAxiosError } from "axios";

type ValidationErrorResponse = {
    statusCode: number;
    message: string | {
        property: string;
        constraints?: Record<string, string>;
        children?: ValidationErrorResponse["message"];
    }[];
    error: string;
};

/**
 * Map NestJS class-validator errors to {field: 'error message'}.
 * If there's a general error, it will be under the 'general' key.
 * @param error
 */
export function parseValidationErrors(error: any): Record<string, string> {
    const result: Record<string, string> = {};

    try {
        const err: ValidationErrorResponse = error;

        if (Array.isArray(err.message)) {
            for (const item of err.message) {
                if (item.constraints) {
                    // Take only first message
                    const firstError = Object.values(item.constraints)[0];
                    if (firstError) {
                        // Capitalize first letter
                        result[item.property] = capitalize(firstError);
                    }
                }

                // Recursively call children
                if (item.children && item.children.length > 0) {
                    Object.assign(result, parseValidationErrors({ message: item.children }));
                }
            }
        } else {
            result['general'] = capitalize(typeof err.message === 'string' ? err.message : 'Произошла какая-то ошибка. Попробуйте позже');
        }
    } catch {
        console.warn("Cannot parse class-validator errors", error);
    }

    return result;
}

// export function getErrorFromResponse(error: any): string {
//     const errorObject = {
//         title: 'Произошла какая-то ошибка',
//         description: 'Повторите попытку позже',
//     }
//
//     return errorObject;
// }

interface AppError {
    title: string;
    message: string;
    statusCode?: number;
    details?: Record<string, string>; // validation errors
    raw?: any; // for debugging
}

/**
 * Parse response error from backend or network and
 * format it to a user-friendly message - AppError.
 * @param error
 */
export function getErrorFromResponse(error: any): AppError {
    // Not an Axios error
    if (!isAxiosError(error)) return {
        title: "Что-то пошло не так",
        message: (typeof error?.message === "string" && error.message) || "Произошла непредвиденная ошибка :(",
        raw: error,
    };

    const axiosError = error as AxiosError<any>;
    const status = axiosError.response?.status;
    const data = axiosError.response?.data;

    // Message may be string or array (class-validator)
    const backendMessage: string | undefined = typeof data?.message === "string"
          ? data.message
          : undefined;

    switch (status) {
        case 400:
            const validationErrors = parseValidationErrors(data);
            return {
                title: "Ошибка валидации",
                message: validationErrors.general || backendMessage || "Данные введены некорректно",
                statusCode: status,
                details: validationErrors,
                raw: data,
            };
        case 401:
            return {
                title: "Войдите в аккаунт",
                message: backendMessage || "Чтобы выполнить этот запрос, необходимо авторизоваться",
                statusCode: status,
                raw: data,
            };
        case 403:
            return {
                title: "Недоступно",
                message: backendMessage || "Вы не можете выполнить это действие",
                statusCode: status,
                raw: data,
            };
        case 500:
            return {
                title: "Ошибка сервера",
                message: backendMessage || "На сервере произошла какая-то ошибка. Попробуйте позже",
                statusCode: status,
                raw: data,
            };
        case 502:
            return {
                title: "Сервис временно недоступен",
                message: "Не удалось получить ответ от сервера. Пожалуйста, попробуйте позже",
                statusCode: status,
                raw: data,
            };
        case 504:
            return {
                title: "Превышено время ожидания",
                message: backendMessage || "Сейчас сервер не отвечает. Попробуйте позже",
                statusCode: status,
                raw: data,
            };
        default:
            return {
                title: "Что-то пошло не так",
                message: backendMessage || "Произошла неизвестная ошибка. Попробуйте позже",
                statusCode: status,
                raw: data,
            };
    }
}