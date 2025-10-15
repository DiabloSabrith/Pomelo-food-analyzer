import { CommonCard } from "@/pages/menu/ui/cards/CommonCard";
import { ROUTES } from "@/shared/consts";
import { FaBellConcierge } from "react-icons/fa6";

export const DietSettingsCard = () => {
    return  <CommonCard
        icon={<FaBellConcierge className="size-8 text-accent-green" />}
        title="Настройки диеты"
        link={ROUTES.DIET_SETTINGS}
    />
}