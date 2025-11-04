import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { FC } from "react";

export const DietPage: FC = () => {
    return (<div className="flex-center size-full">
        <ErrorCard 
            title="Страница пока не готова"
            message="Попробуйте зайти сюда позже"
        />
    </div>);
}
