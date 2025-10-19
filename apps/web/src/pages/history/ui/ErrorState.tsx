import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import React, { FC } from 'react';

type ErrorStateProps = {
    error: Error;
    onRetry?: () => void;
};

export const ErrorState: FC<ErrorStateProps> = ({ error, onRetry }) => {
    return <div className="flex-center size-full pt-32">
        <ErrorCard
            title="Не удалось загрузить сканы"
            message={error?.message ?? 'Произошла неизвестная ошибка'}
            onPress={onRetry}
            buttonText="Попробовать снова"
        />
    </div>;
};

