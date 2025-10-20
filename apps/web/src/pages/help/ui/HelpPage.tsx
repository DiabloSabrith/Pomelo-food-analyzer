import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { FC } from "react";

export const HelpPage: FC = () => {
    return (<div className="flex-center size-full">
        <ErrorCard
            title="Страница пока не готова"
            message="Попробуйте зайти сюда позже"
            href="https://t.me/colorkat"
            buttonText="Связаться с поддержкой"
        />
    </div>);
}
