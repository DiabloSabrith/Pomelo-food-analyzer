import { CommonCard } from "@/pages/menu/ui/cards/CommonCard";
import { ROUTES } from "@/shared/consts";
import { FaBook } from "react-icons/fa6";


export const GlossaryCard = () => {
    return <CommonCard
        icon={<FaBook className="size-8 text-primary-green" />}
        title="Глоссарий"
        description="Список всех добавок"
        link={ROUTES.GLOSSARY}
    />
}