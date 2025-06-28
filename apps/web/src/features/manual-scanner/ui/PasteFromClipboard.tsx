import { useManualScannerDeps } from "@/features/manual-scanner/deps";
import { GreenButton } from "@/shared/ui/buttons/GreenButton";
import { FC } from "react";

export const PasteFromClipboard: FC = () => {
    const {
              setComposition,
              setScannerButtonType,
          } = useManualScannerDeps();

    const handlePaste = async () => {
        if (!navigator.clipboard) {
            alert("Буфер обмена не поддерживается вашим браузером.");
            return;
        }

        try {
            const text = await navigator.clipboard.readText();
            handleCompositionChange(text);
        } catch (error) {
            alert("Не удалось получить данные из буфера обмена. Возможно, нет разрешения.");
            console.error(error);
        }
    };

    const handleCompositionChange = (value: string) => {
        setComposition(value);
        if (!value) setScannerButtonType('enter-text');
        else setScannerButtonType('scan-text');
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
