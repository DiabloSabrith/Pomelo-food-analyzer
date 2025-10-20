import { CommonCard } from "@/pages/menu/ui/cards/CommonCard";
import { ROUTES } from "@/shared/consts";
import { FaBellConcierge } from "react-icons/fa6";

export const DietCard = () => {
    return  <CommonCard
        icon={<FaBellConcierge className="size-8 text-primary-green" />}
        title="Настройки диеты"
        link={ROUTES.DIET}
    />
}