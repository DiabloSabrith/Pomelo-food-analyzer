import { Button, ButtonProps } from "@heroui/button";
import { FC } from 'react';

export const GreenButton: FC<ButtonProps> = (props) => {

    return (
        <Button
            className="bg-accent-green shadow-accent-green"
            variant="shadow"
            color="primary"
            {...props}
        >
            {props.children}
        </Button>
    );
}