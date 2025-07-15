import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { NextPage } from 'next';

export const LoginPage: NextPage = ({}) => {

    return (
        <div
            className="flex-center size-full px-3 py-16"
        >
            <Card
                shadow="sm"
                className="w-full max-w-sm rounded-3xl z-0 bg-accent-green"
            >
                <CardHeader className="text-white flex flex-col items-start">
                    <h2 className="text-xl font-bold">
                        Авторизация
                    </h2>

                    <p className="text-xs text-pretty">
                        Сохраняйте сканы и настраивайте свою диету
                    </p>
                </CardHeader>

                <CardBody className="bg-white rounded-t-3xl">
                    <Form
                        className="w-full flex flex-col gap-4"
                        // onSubmit={(e) => {
                        //     e.preventDefault();
                        //     let data = Object.fromEntries(new FormData(e.currentTarget));
                        //
                        // }}
                    >
                        <Input
                            isRequired
                            errorMessage="Некорректный email"
                            label="Почта"
                            labelPlacement="outside"
                            name="email"
                            placeholder="Введите вашу почту"
                            type="email"
                        />

                        <Input
                            isRequired
                            errorMessage="Пароль должен быть не менее 6 символов"
                            label="Пароль"
                            labelPlacement="outside"
                            name="password"
                            placeholder="Введите пароль"
                            type="text"
                        />

                        <div className="w-full flex justify-between gap-2">
                            <Button type="reset" variant="light">
                                Регистрация
                            </Button>

                            <GreenButton color="primary" type="submit">
                                Войти
                            </GreenButton>
                        </div>
                    </Form>
                </CardBody>
            </Card>
        </div>
    );
};