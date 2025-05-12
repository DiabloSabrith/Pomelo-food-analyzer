import { ScanButton } from "@/features/scan-button";
import { FC } from 'react';

export const Navigation: FC = () => {

    return (
        <div className="fixed bottom-0 left-0 right-0">
            <ScanButton/>
        </div>
    );
}