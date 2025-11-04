import { CommonCard } from "@/pages/menu/ui/cards/CommonCard";
import { ROUTES } from "@/shared/consts";
import { FaCircleQuestion } from "react-icons/fa6";

export const HelpCard = () => {
    return <CommonCard
        icon={<FaCircleQuestion className="size-8 text-primary-green" />}
        title="Помощь"
        link={ROUTES.HELP}
    />
}