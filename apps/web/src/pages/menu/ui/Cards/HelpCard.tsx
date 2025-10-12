import { useQuota } from "@/entities/quota";
import { ROUTES } from "@/shared/consts";
import { Card, CardBody } from "@heroui/react";
import Link from "next/link";
import { FaBellConcierge, FaBook, FaCircleQuestion } from "react-icons/fa6";
import { CardSkeleton } from "../CardSkeleton";

export const HelpCard = () => {
    const {isLoading} = useQuota();
    return (
        <>
            { isLoading ? ( 
                <CardSkeleton/>
            ) : (                   
                <Link href={ROUTES.HELP} className="no-underline">
                    <Card isPressable className="bg-white transition-all hover:shadow-md h-full rounded-3xl w-full" >
                        <CardBody>
                            <div className="flex flex-col justify-between gap-4 w-full">
                                <div className="flex items-center justify-between w-full">
                                    <FaCircleQuestion className="size-8 text-accent-green" />
                                </div>
                                <div>
                                    <h3 className="text-primary-dark font-bold text-lg text-start">Помощь</h3>

                                </div>                        
                            </div>
                        </CardBody>
                    </Card>
                </Link>
            
                ) }
            </>
    );
}