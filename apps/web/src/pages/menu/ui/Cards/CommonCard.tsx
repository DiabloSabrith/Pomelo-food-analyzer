import { useQuota } from "@/entities/quota";
import { CardSkeleton } from "../CardSkeleton";
import { ReactNode } from "react";

export const CommonCard = ({ children }: {children: ReactNode}) => {
    const {isLoading} = useQuota();

    // i dont like if statements, but you need it - i make it
    if (isLoading) return <CardSkeleton/>
    else return <>{children}</>
}