import { Card, CardBody, CardFooter } from "@heroui/card";
import { CircularProgress } from "@heroui/react";
import React, {memo, FC} from 'react';

type ADIProps = {
    ADI: number;
}

const getIndicatorColor = (value: number): string => {
    if (value < 30) return "stroke-[#8BC249]";
    if (value < 70) return "stroke-amber-500";
    if (value >= 70) return "stroke-accent-coral";
    return "stroke-[#8BC249]";
}

export const ADI: FC<ADIProps> = memo(({
    ADI
}) => {

    return (
        <Card
            className="w-36 h-36 border-none bg-gradient-to-br  from-[#8BC249]/12 to-lime-500/20 rounded-3xl"
        >
            <CardBody className="justify-center items-center p-0 text-slate-700">
                <CircularProgress
                    classNames={{
                        svgWrapper: "overflow-hidden flex-center",
                        svg: "w-36 h-36 as drop-shadow-md rotate-[-135deg] origin-center",
                        indicator: getIndicatorColor(ADI),
                        track: "stroke-white/30",
                        base: "overflow-hidden h-52",
                        value: "text-3xl font-bold",
                        label: "absolute bottom-0.75 font-semibold bg-[#dae2cc] rounded-full px-2 py-0.25 ",
                    }}
                    showValueLabel={true}
                    strokeWidth={4}
                    maxValue={100}
                    label="Вредность"
                    valueLabel={ADI}
                    value={ADI/100 * 75}
                />
            </CardBody>
            {/*<CardFooter className="justify-center items-center pt-0">*/}
            {/*    <Chip*/}
            {/*        classNames={{*/}
            {/*            base: "border-1 border-white/30",*/}
            {/*            content: "text-white/90 text-small font-semibold",*/}
            {/*        }}*/}
            {/*        variant="bordered"*/}
            {/*    >*/}
            {/*        2800 Data points*/}
            {/*    </Chip>*/}
            {/*</CardFooter>*/}
        </Card>
    );
});