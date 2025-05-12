import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type ScanButtonContextType  = {
    handleClick: () => void;
    registerClickHandler: (fn: () => void) => void;


};

export const ScanButtonContext = createStrictContext<ScanButtonContextType>();

export const useScanButtonContext = () => {
    return useStrictContext(ScanButtonContext);
};