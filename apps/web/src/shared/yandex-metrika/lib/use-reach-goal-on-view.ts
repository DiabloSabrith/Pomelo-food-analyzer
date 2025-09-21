import { useReachGoalCallback } from "@/shared/yandex-metrika/lib/use-reach-goal-callback";
import type { IntersectionOptions } from 'react-intersection-observer'
import { useInView } from 'react-intersection-observer'

/**
 * Send metrika event when ref elements is in view.
 *
 * @param goal
 * @param params
 * @param useInViewOptions
 */
export const useReachGoalOnView = <TParams extends Record<string, any>>(
    goal: string,
    params?: TParams,
    useInViewOptions?: IntersectionOptions,
) => {
    const reachGoal = useReachGoalCallback();

    const { ref } = useInView({
        // 80%, not 100%, to avoid missing the event with scroll
        threshold  : 0.8,
        triggerOnce: true,
        onChange   : inView => {
            if (inView) {
                reachGoal(goal, params)
            }
        },
        ...useInViewOptions,
    })

    return { ref }
}