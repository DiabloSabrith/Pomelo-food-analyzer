import { arrayRand } from "@/shared/lib/arrays";
import Image from "next/image";
import { FC, memo } from 'react';
import facts from './facts.json';
import avocado from '../assets/avocado.svg';

export const Fact: FC = memo(() => {
    const fact = arrayRand(facts);

    return (
        <div
            className="relative p-4 w-sm rounded-3xl bg-[#CAE7A8] max-w-xs shadow-large z-0"
        >
            <Image
                className="size-16 absolute -bottom-4 -right-3 -z-[1]"
                src={avocado}
                alt=""
            />

            <p className="text-lg text-balance ">
                {fact}
            </p>
        </div>
    );
});