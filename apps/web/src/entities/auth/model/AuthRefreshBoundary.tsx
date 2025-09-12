import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import { FC, PropsWithChildren } from "react";

export const AuthRefresh: FC = async () => {
    'use server'
    console.log('error')
    // try {
    //     await authApi.refresh();
    // } catch (error) {
    //
    // }
    return null;
}

export const AuthRefreshBoundary: FC<PropsWithChildren> = async ({
    children,
}) => {


    return (
        <ErrorBoundary errorComponent={AuthRefresh}>
            {children}
        </ErrorBoundary>
    );
}
