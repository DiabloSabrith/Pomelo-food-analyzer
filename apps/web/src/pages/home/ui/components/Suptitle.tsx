import React, { FC, PropsWithChildren } from 'react';

export const Suptitle: FC<PropsWithChildren> = ({children}) => {
    return <p className="text-muted text-sm w-full font-medium mb-5">{children}</p>
}