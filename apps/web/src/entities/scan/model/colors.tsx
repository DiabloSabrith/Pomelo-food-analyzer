export const getIndicatorStrokeColor = (value: number): string => {
    if (value < 30) return "stroke-[#8BC249]";
    if (value < 70) return "stroke-[#f5a524]";
    if (value >= 70) return "stroke-primary-coral";
    return "stroke-[#8BC249]";
}

export const getIndicatorBgColor = (value: number): string => {
    if (value < 30) return "bg-[#8BC249]";
    if (value < 70) return "bg-[#f5a524]";
    if (value >= 70) return "bg-primary-coral";
    return "bg-[#8BC249]";
}

export const getIndicatorBgGradientColor = (value: number): string => {
    if (value < 30) return "to-[#8BC249]/50";
    if (value < 70) return "to-[#f5a524]/30";
    if (value >= 70) return "to-primary-coral/40";
    return "to-[#8BC249]";
}

export const getTextColor = (value: number): string => {
    if (value < 30) return "text-black";
    if (value < 70) return "text-black";
    if (value >= 70) return "text-white";
    return "text-black";
}