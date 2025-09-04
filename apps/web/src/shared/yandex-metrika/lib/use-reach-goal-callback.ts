import { useMetrika } from "@/shared/yandex-metrika/lib/use-metrika";
import { useCallback } from "react";

export const useReachGoalCallback = <TParams extends Record<string, any>>() => {
    const ym = useMetrika()

    return useCallback(
        (goal: string, params?: TParams) => {
            return ym('reachGoal', goal, params);
        },
        [ym],
    )
}
