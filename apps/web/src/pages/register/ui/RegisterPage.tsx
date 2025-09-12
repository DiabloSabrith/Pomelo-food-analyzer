import { AuthLayout } from '@/widgets/auth-layout';
import { NextPage } from 'next';
import { RegisterForm } from './RegisterForm';

export const RegisterPage: NextPage = () => {
    return (
        <AuthLayout 
            title="Создайте аккаунт"
            description="чтобы сохранять результаты сканирований и настраивать диету"
        >
            <RegisterForm />
        </AuthLayout>
    );
};
