// WIP

import { AxiosError } from 'axios';
import { UseFormSetError } from 'react-hook-form';

/**
 * Interface for backend validation error response
 */
interface BackendErrorResponse {
    message: string | string[];
    statusCode?: number;
    error?: string;
}

/**
 * Maps backend field names to form field names
 */
const fieldMappings: Record<string, string> = {
    email: 'email',
    password: 'password',
    passwordConfirmation: 'passwordConfirmation',
};

/**
 * Handles backend validation errors and sets them on the form
 * @param error - The error from the API call
 * @param setError - React Hook Form setError function
 * @returns Default error message if no specific field errors were set
 */
export function handleBackendErrors<T extends Record<string, any>>(
    error: unknown,
    setError: UseFormSetError<T>
): string | null {
    if (!(error instanceof AxiosError) || !error.response?.data) {
        return 'Ошибка сети. Попробуйте еще раз.';
    }

    const backendError = error.response.data as BackendErrorResponse;

    if (!backendError.message) {
        return 'Произошла ошибка. Попробуйте еще раз.';
    }

    // Handle array of validation messages from class-validator
    if (Array.isArray(backendError.message)) {
        let hasFieldErrors = false;

        backendError.message.forEach((msg: string) => {
            // Try to match error message to a field
            const fieldName = Object.keys(fieldMappings).find(field => 
                msg.toLowerCase().includes(field.toLowerCase())
            );

            if (fieldName && fieldMappings[fieldName]) {
                setError(fieldMappings[fieldName] as any, {
                    type: 'server',
                    message: msg,
                });
                hasFieldErrors = true;
            }
        });

        // If no field-specific errors were found, return general error
        if (!hasFieldErrors) {
            return backendError.message.join('. ');
        }

        return null; // Field errors were set, no general error needed
    }

    // Handle single error message
    if (typeof backendError.message === 'string') {
        // Check if it's a field-specific error
        const fieldName = Object.keys(fieldMappings).find(field => 
            (backendError.message as string).toLowerCase().includes(field.toLowerCase())
        );

        if (fieldName && fieldMappings[fieldName]) {
            setError(fieldMappings[fieldName] as any, {
                type: 'server',
                message: backendError.message,
            });
            return null;
        }

        // Return as general error
        return backendError.message;
    }

    return 'Произошла ошибка. Попробуйте еще раз.';
}
