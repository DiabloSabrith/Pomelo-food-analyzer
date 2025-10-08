'use client';

import { FC } from 'react';
import { Quota } from "@app/interfaces";
import { GuestTariff } from './GuestTariff';
import { FreeTariff } from './FreeTariff';
import { PremiumTariff } from './PremiumTariff';

interface TariffProps {
    quota: Quota;
}

export const Tariff: FC<TariffProps> = ({ quota }) => {
    // Guest user - has guestId
    if (quota.guestId) {
        return <GuestTariff quota={quota} />;
    }

    // Premium user - has AI analysis
    if (quota.aiAnalysisAvailable) {
        return <PremiumTariff quota={quota} />;
    }

    // Free registered user
    return <FreeTariff quota={quota} />;
};

