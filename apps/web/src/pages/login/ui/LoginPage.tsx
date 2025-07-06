import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { NextPage } from 'next';

export const LoginPage: NextPage = ({}) => {

    return (
        <div className="flex-center h-full">
            <h1>CI/CD check 2</h1>
            <Form
                className="w-full max-w-xs flex flex-col gap-4"
                // onSubmit={(e) => {
                //     e.preventDefault();
                //     let data = Object.fromEntries(new FormData(e.currentTarget));
                //
                // }}
            >
                <Input
                    isRequired
                    errorMessage="Please enter a valid username"
                    label="Username"
                    labelPlacement="outside"
                    name="username"
                    placeholder="Enter your username"
                    type="text"
                />

                <Input
                    isRequired
                    errorMessage="Please enter a valid email"
                    label="Email"
                    labelPlacement="outside"
                    name="email"
                    placeholder="Enter your email"
                    type="email"
                />
                <div className="flex gap-2">
                    <GreenButton color="primary" type="submit">
                        Войти
                    </GreenButton>
                    <Button type="reset" variant="flat">
                        Регистрация
                    </Button>
                </div>
            </Form>
        </div>
    );
};