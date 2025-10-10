import { ProtectedRoute } from "@/entities/auth";
import { NextPage } from 'next';
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";

export const SubscriptionPage: NextPage = async ({}) => {
    const features = [
        {
            icon: "🔍",
            title: "Безлимитные сканирования",
            description: "Сканируйте состав любых продуктов без ограничений"
        },
        {
            icon: "🤖",
            title: "AI-анализ состава",
            description: "Получайте развернутый анализ состава от искусственного интеллекта"
        },
        {
            icon: "📊",
            title: "Детальная аналитика",
            description: "Отслеживайте свой рацион и получайте персональные рекомендации"
        },
        {
            icon: "⚡",
            title: "Приоритетная обработка",
            description: "Мгновенный анализ продуктов без очередей"
        },
        {
            icon: "🔔",
            title: "Персональные уведомления",
            description: "Настройте оповещения об аллергенах и нежелательных ингредиентах"
        },
        {
            icon: "📱",
            title: "Синхронизация устройств",
            description: "Доступ к вашей истории сканирований на всех устройствах"
        }
    ];

    return (
        <ProtectedRoute authOnly>
            <div className="min-h-screen py-12 px-4">
                <div className="max-w-5xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 mb-4">
                            <h1 className="font-bold text-5xl md:text-6xl text-orange-300 text-shadow-md text-shadow-orange-300">
                                Pomelo Plus
                            </h1>
                            <Chip color="warning" variant="shadow" size="lg">
                                BETA
                            </Chip>
                        </div>
                        <p className="text-xl text-gray-400 mt-4">
                            Премиум возможности для заботы о вашем здоровье
                        </p>
                    </div>

                    {/* Special Offer Card */}
                    <Card className="mb-8 bg-gradient-to-br from-orange-500/10 to-green-500/10 border-2 border-orange-300/30">
                        <CardBody className="p-8">
                            <div className="text-center">
                                <div className="text-5xl mb-4">🎁</div>
                                <h2 className="text-3xl font-bold text-orange-300 mb-4">
                                    Получите Pomelo Plus бесплатно!
                                </h2>
                                <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
                                    Станьте ранним пользователем Pomelo Plus - просто оформите подписку
                                    и получите все премиум возможности без ограничений на время бета-теста.
                                </p>
                                <p className="text-sm text-gray-400 mb-6">
                                    По окончанию действия подписки мы пришлём уведомление вам на почту.
                                    Не бойтесь, это бесплатно ;)
                                </p>

                                {/* Price */}
                                <div className="flex items-center justify-center gap-4 mb-6">
                                    <span className="text-3xl text-gray-500 line-through">
                                        299₽/мес
                                    </span>
                                    <span className="text-5xl font-bold text-accent-green">
                                        0₽
                                    </span>
                                </div>

                                <GreenButton
                                    size="lg"
                                    className="text-xl px-12 py-6 h-auto"
                                >
                                    Активировать Pomelo Plus
                                </GreenButton>
                            </div>
                        </CardBody>
                    </Card>

                    {/* Features Grid */}
                    <div className="mb-8">
                        <h3 className="text-2xl font-bold text-center mb-8 text-orange-300">
                            Что входит в подписку
                        </h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {features.map((feature, index) => (
                                <Card key={index} className="bg-default-100/50 backdrop-blur">
                                    <CardBody className="p-6">
                                        <div className="text-4xl mb-3">{feature.icon}</div>
                                        <h4 className="text-lg font-semibold mb-2 text-orange-300">
                                            {feature.title}
                                        </h4>
                                        <p className="text-sm text-gray-400">
                                            {feature.description}
                                        </p>
                                    </CardBody>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <Card className="bg-default-100/30 backdrop-blur">
                        <CardHeader className="pb-0 pt-6 px-6">
                            <h3 className="text-xl font-bold text-orange-300">
                                ❓ Частые вопросы
                            </h3>
                        </CardHeader>
                        <CardBody className="px-6 pb-6">
                            <div className="space-y-4">
                                <div>
                                    <p className="font-semibold text-gray-200 mb-1">
                                        Когда начнется оплата?
                                    </p>
                                    <p className="text-sm text-gray-400">
                                        На время бета-теста подписка полностью бесплатна.
                                        Мы обязательно уведомим вас заранее, если что-то изменится.
                                    </p>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-200 mb-1">
                                        Можно ли отменить подписку?
                                    </p>
                                    <p className="text-sm text-gray-400">
                                        Да, вы можете отменить подписку в любой момент в настройках профиля.
                                    </p>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-200 mb-1">
                                        Что будет после бета-теста?
                                    </p>
                                    <p className="text-sm text-gray-400">
                                        Ранние пользователи получат специальные условия и скидки на подписку.
                                    </p>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>
        </ProtectedRoute>
    );
};

