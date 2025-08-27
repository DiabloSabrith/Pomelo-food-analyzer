import { useStrictContext } from "@/shared/lib/react";
import { YandexMetrikaContext } from "@/shared/yandex-metrika/model/context";

export const useMetrika = () => {
    const { ym } = useStrictContext(YandexMetrikaContext);
    return ym;
}