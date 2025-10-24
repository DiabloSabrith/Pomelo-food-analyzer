'use client';

import { useLoginForm } from "@/pages/login/lib/use-login-form";
import { ROUTES } from "@/shared/consts/routes";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { Alert } from "@heroui/alert";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Link } from "@heroui/link";
import { FaLock, FaRegEnvelope } from "react-icons/fa6";

export const LoginForm = () => {
    const {
              email,
              setEmail,
              password,
              setPassword,
              isLoading,
              errors,
              handleSubmit,
          } = useLoginForm();

    return (
        <>
            {/* General error message */}
            {errors?.general && (
                <Alert
                    radius="lg"
                    className="mb-4"
                    color="danger"
                    description={errors?.general}
                />
            )}

            <Form
                className="flex flex-col gap-4 w-full"
                onSubmit={handleSubmit}
                validationBehavior="aria"
                validationErrors={errors}
            >
                <div className="space-y-4 w-full">
                    <Input
                        autoFocus
                        placeholder="Введите ваш email"
                        type="email"
                        name="email"

                        value={email}
                        onValueChange={setEmail}
                        isRequired
                        errorMessage={errors?.email}
                        isInvalid={!!errors?.email}

                        startContent={<FaRegEnvelope
                            size={18}
                            className={errors?.email ? "text-primary-coral animate-shake" : "text-primary-green"}
                        />}
                        variant="bordered"
                        size="lg"
                        radius="lg"
                    />

                    <Input
                        placeholder="Пароль"
                        type="password"
                        name="password"

                        value={password}
                        onValueChange={setPassword}
                        isRequired
                        errorMessage={errors?.password}
                        isInvalid={!!errors?.password}

                        startContent={<FaLock
                            size={18}
                            className={errors?.password ? "text-primary-coral animate-shake" : "text-primary-green"}
                        />}
                        variant="bordered"
                        size="lg"
                        radius="lg"
                    />
                </div>

                <div className="ml-auto">
                    <Link
                        href={ROUTES.AUTH_RESET_PASSWORD}
                        className="text-gray-600 hover:text-primary-green text-sm transition-colors duration-100 rounded-sm"
                    >
                        Восстановить пароль
                    </Link>
                </div>

                <GreenButton
                    type="submit"
                    size="lg"
                    radius="lg"
                    className="w-full font-semibold tracking-wide"
                    isLoading={isLoading}
                >
                    Войти
                </GreenButton>
            </Form>
        </>
    );
};
