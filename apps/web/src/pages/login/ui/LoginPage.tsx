import { NextPage } from 'next';
import { AuthBackground } from '@/shared/ui/auth/AuthBackground';
import { LoginForm } from './LoginForm';

export const LoginPage: NextPage = () => {
    return (
        <div className="bg-white h-screen flex flex-col">
            <AuthBackground alt="Authentication" />
            
            <div className="flex-1 min-h-24"></div>
            
            <div className="px-6 py-8 bg-white rounded-t-4xl relative z-10 shadow-2xl">
                <LoginForm />
            </div>
        </div>
    );
};