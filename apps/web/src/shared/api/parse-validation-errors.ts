import { capitalize } from "@/shared/lib/strings";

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
                        result[item.property] = firstError.charAt(0).toUpperCase() + firstError.slice(1);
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
