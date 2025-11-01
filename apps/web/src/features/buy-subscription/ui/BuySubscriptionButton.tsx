'use client';
import { useAuthStore } from "@/entities/auth";
import { useSubscription } from "@/entities/subscription";
import { useBuySubscription } from "@/features/buy-subscription/lib/use-buy-subscription";
import { ROUTES } from "@/shared/consts";
import { ErrorCard } from "@/shared/ui/error/ErrorCard";
import { SuccessCard } from "@/shared/ui/success/SuccessCard";
import { useReachGoalCallback, useReachGoalEffect } from "@/shared/yandex-metrika/lib";
import { Button } from "@heroui/button";
import { Modal, ModalContent } from "@heroui/modal";
import { observer } from "mobx-react-lite";
import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from 'react';

export const BuySubscriptionButton: FC = observer(() => {
    const router = useRouter();
    const authStore = useAuthStore();
    const { data: subscription, isPending: isSubscriptionPending } = useSubscription();
    const { mutateAsync: buySubscription, isPending, isError, error } = useBuySubscription();
    const [showResult, setShowResult] = useState(false);

    useReachGoalEffect('view-subscription-page');
    const reachGoal = useReachGoalCallback();

    // On mount refetch user because Subscription page is FORCE-STATIC
    // and don't have up-to-date user data
    useEffect(() => {
        authStore.refetchUser();
    }, []);

    const handleClick = async () => {
        if (!authStore.user) router.push(`${ROUTES.AUTH_LOGIN}?redirect_url=${encodeURIComponent(ROUTES.SUBSCRIPTION)}`);
        if (subscription) return;

        reachGoal('click-buy-subscription');

        try {
            const result = await buySubscription();
            reachGoal('subscription-activated');
        } catch (error) {
            console.error("Ошибка покупки:", error);
            reachGoal('subscription-error');
        }

        setShowResult(true);
    }

    const handleClose = () => {
        router.push(ROUTES.SCANNER);
    }

    return (
        <>
            <Button
                size="lg"
                className="w-full max-w-sm mx-auto bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold text-base shadow-[0_0_25px_rgba(0,255,150,0.25)]"
                disabled={!!subscription}
                onPress={handleClick}
                isLoading={isPending || isSubscriptionPending}
            >
                {subscription ? 'У вас уже есть подписка' : 'Получить Pomelo Plus бесплатно'}
            </Button>

            <Modal
                classNames={{
                    base       : "p-0 m-0",
                    wrapper    : "p-0 m-0",
                    closeButton: "hidden",
                }}
                backdrop="blur"
                isOpen={showResult || isError}
                onClose={handleClose}
                placement="center"
            >
                <ModalContent className="rounded-3xl w-max">
                    {isError
                        ? <ErrorCard
                            title="Не удалось оформить подписку"
                            message="Произошла ошибка при оформлении подписки. Пожалуйста, попробуйте снова."
                            buttonText="Вернуться"
                            onPress={handleClose}
                        />
                        : <SuccessCard
                            title="Спасибо за покупку!"
                            message="Ваша подписка оформлена, теперь вы можете сканировать продукты без ограничений!"
                            buttonText="Сканировать"
                            onPress={handleClose}
                        />
                    }
                </ModalContent>
            </Modal>
        </>
    );
});