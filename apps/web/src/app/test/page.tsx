import { ClientComponent } from "@/app/test/ClientComponent";
import { authApi } from "@/entities/auth";

export default async ({}) => {
    const user = await authApi.getCurrentUser();
    return (
        <div>
            Server userId: {user?.fullUserProfile.id}
            <ClientComponent />
        </div>
    )
};
