'use client'

import { useMetrika } from "@/shared/yandex-metrika/lib/use-metrika";
import { useEffect, useState } from "react";

export const useClientId = () => {
    const ym = useMetrika();
    const [clientId, setClientId] = useState<string | null>(null);

    useEffect(() => {
        if (clientId) return;

        ym('getClientID', (id: string) => {
            setClientId(id);
        });
    }, [ym]);

    return clientId;
};
