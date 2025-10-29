import React, { FC, PropsWithChildren } from 'react';

export const Title: FC<PropsWithChildren> = ({children}) => {
    return  <h2 className='text-title-black text-[28px]/[1.2] font-bold w-full text-pretty'>
        {children}
    </h2>
}