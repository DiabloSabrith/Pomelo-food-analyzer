export function checkIsMobile(userAgent?: string): boolean {
    const ua = userAgent || navigator.userAgent;

    const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i;

    return mobileRegex.test(ua);
}