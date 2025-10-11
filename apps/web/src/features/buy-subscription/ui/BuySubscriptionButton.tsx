'use client';
import { useAuthStore } from "@/entities/auth";
import { useSubscription } from "@/entities/subscription";
import { useBuySubscription } from "@/features/buy-subscription/lib/use-buy-subscription";
import { ROUTES } from "@/shared/consts";
import { Button } from "@heroui/button";
import { Modal, ModalBody, ModalContent, ModalFooter } from "@heroui/modal";
import { observer } from "mobx-react-lite";
import { useRouter } from "next/navigation";
import { FC, useEffect, useState } from 'react';

export const BuySubscriptionButton: FC = observer(() => {
    const router = useRouter();
    const authStore = useAuthStore();
    const { data: subscription } = useSubscription();
    const { mutateAsync: buySubscription, isPending, isError, error } = useBuySubscription();

    const [isOpen, setIsOpen] = useState(false);

    // On mount refetch user because Subscription page is FORCE-STATIC
    // and don't have up-to-date user data
    useEffect(() => {
        authStore.refetchUser();
    }, []);

    const handleClick = async () => {
        if (!authStore.user) router.push(ROUTES.AUTH_LOGIN);
        // if (subscription) return;

        setIsOpen(true);

        try {
            const result = await buySubscription();
            console.log(result);
        } catch (error) {
            console.error("Ошибка покупки:", error);
        }
    }

    const handleClose = () => {
        router.push(ROUTES.SCANNER);
    }

    return (
        <>
            <Button
                size="lg"
                className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold text-base shadow-[0_0_25px_rgba(0,255,150,0.25)]"
                // disabled={!!subscription}
                onPress={handleClick}
                isLoading={isPending}
            >
                {subscription ? 'У вас уже есть подписка' : 'Получить Pomelo Plus бесплатно'}
            </Button>

            <Modal backdrop="blur" isOpen={isOpen} onClose={handleClose}>
                <ModalContent>
                    <ModalBody>
                        <p>
                            Спасибо за поддержку Pomelo Plus!
                            Ваша подписка оформлена, теперь вы можете сканировать продукты без ограничений.
                        </p>
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" onPress={handleClose}>
                            Сканировать
                        </Button>
                    </ModalFooter>

                </ModalContent>
            </Modal>
        </>
    );
});