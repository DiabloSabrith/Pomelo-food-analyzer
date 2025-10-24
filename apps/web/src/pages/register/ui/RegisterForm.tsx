'use client';

import { useRegisterForm } from "@/pages/register/lib/use-register-form";
import { ROUTES } from "@/shared/consts/routes";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { Alert } from "@heroui/alert";
import { Checkbox } from "@heroui/checkbox";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Link } from "@heroui/link";
import { FaLock, FaRegEnvelope } from "react-icons/fa6";

export const RegisterForm = () => {
    const {
              email,
              setEmail,
              password,
              setPassword,
              confirmPassword,
              setConfirmPassword,
              acceptedTerms,
              setAcceptedTerms,

              isLoading,
              errors,
              handleSubmit,
          } = useRegisterForm();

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

                    <Input
                        placeholder="Повторите пароль"
                        type="password"
                        name="confirm_password"

                        value={confirmPassword}
                        onValueChange={setConfirmPassword}
                        isRequired
                        errorMessage={errors?.confirmPassword}
                        isInvalid={!!errors?.confirmPassword}

                        startContent={<FaLock
                            size={18}
                            className={errors?.confirmPassword ? "text-primary-coral animate-shake" : "text-primary-green"}
                        />}
                        variant="bordered"
                        size="lg"
                        radius="lg"
                    />

                    <div className="flex items-center gap-1 my-2 w-full">
                        <Checkbox
                            name="accepted_terms"
                            isSelected={acceptedTerms}
                            onValueChange={setAcceptedTerms}
                            isRequired
                            isInvalid={!!errors?.acceptedTerms}
                            size="lg"
                            classNames={{label: 'text-md'}}
                        >
                            Согласен с
                        </Checkbox>

                        <Link
                            target="_blank"
                            href={ROUTES.AUTH_TERMS}
                            className="text-primary-green hover:underline rounded-sm"
                            onPointerDown={(e) => e.stopPropagation()}
                        >
                            условиями
                        </Link>
                    </div>
                </div>

                <GreenButton
                    type="submit"
                    size="lg"
                    radius="lg"
                    className="w-full font-semibold tracking-wide"
                    isLoading={isLoading}
                >
                    Создать аккаунт
                </GreenButton>
            </Form>
        </>
    );
};
