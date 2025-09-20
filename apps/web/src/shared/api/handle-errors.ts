import { AxiosError } from "axios";

interface ValidationErrors {
    [key: string]: string | undefined;
    general?: string;
}

/**
 * Handles backend validation errors from NestJS + class-validator and maps them to a consistent format.
 * @param error - The error object, typically an AxiosError.
 * @param fields - Array of field names to map errors to (e.g., ['email', 'password']).
 * @returns An object with field-specific errors and a general error if applicable.
 */
export const handleErrors = (error: unknown, fields: string[]): ValidationErrors => {
    const errors: ValidationErrors = {};

    if (!(error instanceof AxiosError) || !error.response?.data) {
        return { general: 'Ошибка сети. Пожалуйста, попробуйте ещё раз' };
    }

    const { message } = error.response.data;

    if (!message) {
        return { general: 'Произошла непредвиденная ошибка' };
    }

    // Try parse class-validator errors
    if (Array.isArray(message)) {
        message.forEach((msg: string) => {
            const matchedField = fields.find(field => msg.toLowerCase().includes(field.toLowerCase()));
            errors[matchedField || 'general'] = msg;
        });
    } else {
        errors.general = message;
    }

    return errors;
};