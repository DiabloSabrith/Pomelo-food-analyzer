import { createStrictContext, useStrictContext } from "@/shared/lib/react";

export type ScannerButtonContextType = {
    handleClick: () => void;
    registerClickHandler: (fn: () => void) => void;
};

export const ScannerButtonContext = createStrictContext<ScannerButtonContextType>();

export const useScannerButtonContext = () => {
    return useStrictContext(ScannerButtonContext);
};