import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { FC } from "react";

export const PasteFromClipboard: FC = () => {
    const { setText } = useManualScannerDeps();

    const handlePaste = async () => {
        if (!navigator.clipboard) {
            alert("Буфер обмена не поддерживается вашим браузером.");
            return;
        }

        try {
            const text = await navigator.clipboard.readText();
            setText(text);
        } catch (error) {
            alert("Не удалось получить данные из буфера обмена. Возможно, нет разрешения.");
            console.error(error);
        }
    };

    return (
        <GreenButton
            className="shadow-default w-full"
            onPress={handlePaste}
        >
            Вставить из буфера обмена
        </GreenButton>
    );
};
