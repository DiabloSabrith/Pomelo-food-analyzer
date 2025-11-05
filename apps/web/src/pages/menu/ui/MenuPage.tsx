import { AuthWidget } from "@/pages/menu/ui/auth-widget/AuthWidget";
import { Version } from "@/shared/ui/layout/Version"
import { DietCard } from "./cards/DietCard"
import { GlossaryCard } from "./cards/GlossaryCard"
import { HelpCard } from "./cards/HelpCard"
import { QuotaCard } from "./cards/QuotaCard"
import { SubscriptionAd } from "./SubscriptionAd"

export const MenuPage = () => {
    return (
        <div className="min-h-screen p-6 pb-24 container-mobile">

            <div className="mx-auto max-w-3xl">
                <AuthWidget />

                <div className="mt-6">
                    <SubscriptionAd />
                </div>

                {/* Widgets Grid */}
                <div className="grid gap-2 grid-cols-2 grid-rows-auto mt-6">
                    <QuotaCard/>

                    <DietCard/>

                    <GlossaryCard/>

                    <HelpCard/>
                </div>

                <Version/>
            </div>
        </div>
    )
}

