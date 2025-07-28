import { Request } from "express";

export type DeviceInfo = {
    device?: string;
    userAgent?: string;
    ip?: string;
}

export const getDeviceInfo = (req: Request<unknown>): DeviceInfo => {
    const { ip, body, headers } = req;
    return {
        ip,
        device: body?.device ?? headers['x-device'] ?? 'unknown',
        userAgent: headers['user-agent'] ?? 'unknown',
    }
}