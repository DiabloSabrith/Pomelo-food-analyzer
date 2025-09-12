import { ClientComponent } from "@/app/test/ClientComponent";

export default async ({}) => {
    // const user = await authApi.getCurrentUser();
    return (
        <div>
            {/*Server userId: {user?.fullUserProfile.id}*/}
            <ClientComponent />
        </div>
    )
};
