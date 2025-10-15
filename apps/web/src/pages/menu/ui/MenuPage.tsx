import { AuthWidget } from "@/pages/menu/ui/auth-widget/AuthWidget";
import { Version } from "@/shared/ui/layout/Version"
import { DietSettingsCard } from "./cards/DietSettingsCard"
import { GlossaryCard } from "./cards/GlossaryCard"
import { HelpCard } from "./cards/HelpCard"
import { QuotaCard } from "./cards/QuotaCard"
import { SubscriptionAd } from "./SubscriptionAd"

export const MenuPage = () => {
    return (
        <div className="min-h-screen p-6 pb-24">

            <div className="mx-auto max-w-3xl">
                <AuthWidget />

                <div className="mt-6">
                    <SubscriptionAd />
                </div>

                {/* Widgets Grid */}
                <div className="grid gap-2 grid-cols-2 grid-rows-auto mt-6">
                    <QuotaCard/>

                    <DietSettingsCard/>

                    <GlossaryCard/>

                    <HelpCard/>
                </div>

                <Version/>
            </div>
        </div>
    )
}

