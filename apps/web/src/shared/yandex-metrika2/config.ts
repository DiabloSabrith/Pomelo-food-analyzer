export const YANDEX_METRIKA_ID = Number(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || 0);

export const yandexMetrikaConfig = {
    isActive: true || process.env.NODE_ENV === 'production' && YANDEX_METRIKA_ID > 0,
    id: YANDEX_METRIKA_ID,
}