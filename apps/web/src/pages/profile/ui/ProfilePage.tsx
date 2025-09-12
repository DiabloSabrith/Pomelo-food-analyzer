import { authApi } from "@/entities/auth";
import { ROUTES } from "@/shared/consts";
import { NextPage } from 'next';
import { redirect } from "next/navigation";

export const ProfilePage: NextPage = async ({}) => {
    try {
        const user = await authApi.getCurrentUser()
        // if (!user)
    } catch (error) {
        return redirect(ROUTES.AUTH_LOGIN);
    }

    return (
        <div className="flex flex-col gap-10 justify-center items-center h-screen">
            <div className="flex flex-col items-center">
                <h1 className="font-bold text-6xl text-shadow-md text-shadow-orange-300 text-orange-300">
                    Profile
                </h1>
            </div>
        </div>
    );
};