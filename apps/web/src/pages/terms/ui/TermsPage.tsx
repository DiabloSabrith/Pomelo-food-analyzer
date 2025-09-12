import { NextPage } from 'next';
import { AuthBackground } from '@/shared/ui/auth/AuthBackground';

export const TermsPage: NextPage = () => {
    return (
        <div className="bg-white h-screen flex flex-col">
            <AuthBackground alt="Terms" />
            
            <div className="flex-1 min-h-24"></div>
            
            <div className="px-6 py-8 bg-white rounded-t-4xl relative z-10 shadow-2xl max-h-[75vh] overflow-hidden flex flex-col">
                <div className="w-full max-w-md mx-auto flex flex-col h-full">
                    <h1 className="text-gray-900 text-3xl font-semibold text-center mb-6 font-sans">
                        Условия использования
                    </h1>
                    
                    <div className="flex-1 overflow-y-auto pr-2 space-y-4 text-gray-700 text-sm leading-relaxed">
                        <section>
                            <h2 className="font-semibold text-gray-900 mb-2">1. Общие положения</h2>
                            <p>
                                Используя приложение Pomelo, вы соглашаетесь с данными условиями использования. 
                                Приложение предназначено для анализа состава продуктов питания и предоставления 
                                информации о их пищевой ценности.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-gray-900 mb-2">2. Ответственность пользователя</h2>
                            <p>
                                Пользователь обязуется использовать приложение только в законных целях. 
                                Информация, предоставляемая приложением, носит справочный характер и не заменяет 
                                консультацию специалиста.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-gray-900 mb-2">3. Точность информации</h2>
                            <p>
                                Мы стремимся предоставлять точную информацию о составе продуктов, однако не можем 
                                гарантировать 100% точность всех данных. Всегда проверяйте информацию на упаковке продукта.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-gray-900 mb-2">4. Обработка данных</h2>
                            <p>
                                Мы собираем и обрабатываем данные в соответствии с нашей политикой конфиденциальности. 
                                Ваши данные используются исключительно для улучшения качества сервиса.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-gray-900 mb-2">5. Ограничение ответственности</h2>
                            <p>
                                Разработчики не несут ответственности за любые последствия, возникшие в результате 
                                использования приложения. Использование осуществляется на свой страх и риск.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-semibold text-gray-900 mb-2">6. Изменения условий</h2>
                            <p>
                                Мы оставляем за собой право изменять данные условия использования. О существенных 
                                изменениях мы уведомим пользователей через приложение.
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};
