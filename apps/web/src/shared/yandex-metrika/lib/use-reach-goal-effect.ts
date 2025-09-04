'use client'
import { useReachGoalCallback } from "@/shared/yandex-metrika/lib/use-reach-goal-callback";
import { useEffect } from "react";

export const useReachGoalEffect = <TParams extends Record<string, any>>(
    goal: string,
    params?: TParams
) => {
    const reachGoal = useReachGoalCallback<TParams>();
    useEffect(() => {
        reachGoal(goal, params);
    }, [reachGoal, goal, params]);
}
