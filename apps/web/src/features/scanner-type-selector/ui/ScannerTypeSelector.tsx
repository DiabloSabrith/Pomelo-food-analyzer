import { ScanType } from "@/entities/scan";
import { SetState } from "@/shared/lib/react";
import { Select, SelectItem } from "@heroui/react";
import { FC } from 'react';


const options = [
    {key: ScanType.FOOD, label: 'Еда'},
    {key: ScanType.COSMETIC, label: 'Косметика'},
]

export const ScannerTypeSelector: FC<{
    scannerType: ScanType,
    setScannerType: SetState<ScanType>,
}> = ({
    scannerType,
    setScannerType,
}) => {
    return (
        <Select
            aria-label="Выбор типа сканера"
            disabledKeys={[ScanType.COSMETIC]}
            selectedKeys={[scannerType]}
            size="sm"
            placeholder="Еда"
            radius="full"
            selectionMode="single"
            classNames={{
                base: "w-20",
                trigger: "min-h-7 h-7",
                value: "text-center",
                popoverContent: "w-32"
            }}
            onSelectionChange={(keys) => {
                const newType = Array.from(keys)[0] as ScanType;
                if (newType) {
                    setScannerType(newType);
                }
            }}
        >
            {options.map((option) => (
                <SelectItem
                    key={option.key}
                >
                    {option.label}
                </SelectItem>
            ))}
        </Select>
    )
}