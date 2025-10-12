import { useQuota } from "@/entities/quota";
import { ROUTES } from "@/shared/consts";
import { Card, CardBody, CardHeader } from "@heroui/react";
import Link from "next/link";
import { FaWallet } from "react-icons/fa6";
import { CardSkeleton } from "../CardSkeleton";

export const QuotaCard = () => {
    const {isLoading, data} = useQuota();
    return (
        <>
            { isLoading ? ( 
                <CardSkeleton/>
            ) : (                   
                <Link href={ROUTES.SUBSCRIPTION} className="no-underline">
                    <Card isPressable className="bg-white transition-all hover:shadow-md h-full rounded-3xl w-full" >
                        <CardBody>
                            <div className="flex flex-col justify-between gap-4 w-full">
                                <div className="flex items-center justify-between w-full">
                                    <FaWallet className="size-8 text-accent-green" />
                                    <p className="text-2xl font-bold text-primary-dark">{data?.quota.balance}</p>
                                </div>
                                <div>
                                    <h3 className="text-primary-dark font-bold text-lg text-start">Кошелёк</h3>
                                    <p className="text-muted-foreground text-sm text-start">Баланс сканов</p>
                                </div>                        
                            </div>
                        </CardBody>
                    </Card>
                </Link>
            
                ) }
            </>
    );
}