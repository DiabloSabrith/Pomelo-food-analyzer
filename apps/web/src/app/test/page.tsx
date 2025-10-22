import { ClientComponent } from "@/app/test/ClientComponent";
import { Metadata } from "next";

export const metadata: Metadata = {
    robots: {
        index: false
    }
}

export default async ({}) => {
    // const user = await authApi.getCurrentUser();
    return (
        <div>
            {/*Server userId: {user?.fullUserProfile.id}*/}
            <ClientComponent />
        </div>
    )
};
