import { ScannerButton } from "@/features/scan-button";
import { ROUTES } from "@/shared/consts";
import { ReactNode } from "react";
import { FaHistory } from "react-icons/fa";
import { FaListUl, FaUser } from "react-icons/fa6";

export type NavLinkItem = {
    title: string,
    link: string,
    component: (props: {isActive: boolean}) => ReactNode;
}

export const navItems: NavLinkItem[] = [
    {
        title: "История",
        link : ROUTES.HISTORY,
        component: () => <FaHistory className="size-6" />
    },
    {
        title: "Сканер",
        link : ROUTES.SCANNER,
        component: ({isActive}) => <ScannerButton isActive={isActive}/>
    },
    {
        title: "Профиль",
        link : ROUTES.MENU,
        component: () => <FaListUl className="size-6" />
    }
];