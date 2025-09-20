import { ProtectedRoute } from "@/entities/auth";
import { NextPage } from 'next';

export const ProfilePage: NextPage = async ({}) => {
    return (
        <ProtectedRoute authOnly>
            <div className="flex flex-col gap-10 justify-center items-center h-screen">
                <div className="flex flex-col items-center">
                    <h1 className="font-bold text-6xl text-shadow-md text-shadow-orange-300 text-orange-300">
                        Profile
                    </h1>
                </div>
            </div>
        </ProtectedRoute>
    );
};