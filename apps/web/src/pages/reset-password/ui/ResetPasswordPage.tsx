import { ROUTES } from "@/shared/consts";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { FC } from "react";

export const ResetPasswordPage: FC = () => {
    return (<div className="flex-center size-full">
        <ErrorCard 
            title="Страница пока не готова"
            message="Попробуйте зайти сюда позже. Если у вас возникли проблемы, обратитесь в поддержку"
            href={ROUTES.SUPPORT}
            buttonText="Написать в поддержку"
        />
    </div>);
}