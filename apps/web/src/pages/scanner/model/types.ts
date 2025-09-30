export type ScanError = {
    title: string;
    message: string;
    buttonText?: string;
    onPress?: () => void;
    href?: string;
};