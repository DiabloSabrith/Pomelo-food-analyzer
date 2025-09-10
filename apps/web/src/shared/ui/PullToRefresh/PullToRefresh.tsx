// components/pull-to-refresh.tsx
'use client'

import { useQueryClient } from '@tanstack/react-query'
import { FC, PropsWithChildren, useEffect, useState } from 'react'

export const PullToRefresh: FC<PropsWithChildren<{
    queryKey: string[]
}>> = ({ queryKey, children }) => {
    const [isPulling, setIsPulling] = useState(false)
    const [startY, setStartY] = useState(0)
    const [refreshing, setRefreshing] = useState(false)
    const queryClient = useQueryClient()

    useEffect(() => {
        let pullDistance = 0

        const handleTouchStart = (e: TouchEvent) => {
            // Проверяем, находимся ли мы вверху страницы
            if (window.scrollY === 0) {
                setIsPulling(true)
                setStartY(e.touches[0].clientY)
            }
        }

        const handleTouchMove = (e: TouchEvent) => {
            if (!isPulling) return

            pullDistance = e.touches[0].clientY - startY

            // Если потянули достаточно вниз
            if (pullDistance > 100) {
                setRefreshing(true)
            }
        }

        const handleTouchEnd = () => {
            if (refreshing) {
                // Обновляем данные
                queryClient.invalidateQueries({ queryKey })

                // Имитируем задержку загрузки для плавности UX
                setTimeout(() => {
                    setRefreshing(false)
                }, 1000)
            }

            setIsPulling(false)
            pullDistance = 0
        }

        window.addEventListener('touchstart', handleTouchStart)
        window.addEventListener('touchmove', handleTouchMove)
        window.addEventListener('touchend', handleTouchEnd)

        return () => {
            window.removeEventListener('touchstart', handleTouchStart)
            window.removeEventListener('touchmove', handleTouchMove)
            window.removeEventListener('touchend', handleTouchEnd)
        }
    }, [isPulling, startY, refreshing, queryClient, queryKey])

    return (
        <div>
            {refreshing && (
                <div className="pb-4">
                    Обновление
                </div>
            )}

            {children}
        </div>
    )
}

// Использование в ScanHistoryList
// <PullToRefresh queryKey={['scans', 'history', { search: searchQuery, status: statusFilter }]}>
// content
// </PullToRefresh>
