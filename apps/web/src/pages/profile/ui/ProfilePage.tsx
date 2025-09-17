import { authApi } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { AuthRoute } from "@/shared/private-routes";
import { NextPage } from 'next';
import { redirect } from "next/navigation";

export const ProfilePage: NextPage = async ({}) => {
    try {
        console.log('we need cookies before')
        const user = await authApi.getCurrentUser();
        console.log(user)

    } catch (error) {
        console.log( error)
        console.log('NOT AUTHENTICATED!!!')
        // return redirect(ROUTES.AUTH_LOGIN);
    }

    return (
        // <AuthRoute>
            <div className="flex flex-col gap-10 justify-center items-center h-screen">
                <div className="flex flex-col items-center">
                    <h1 className="font-bold text-6xl text-shadow-md text-shadow-orange-300 text-orange-300">
                        Profile
                    </h1>
                </div>
            </div>
        // </AuthRoute>
    );
};