import { Request } from "express";

export type DeviceInfo = {
    device?: string;
    userAgent?: string;
    ip?: string;
}

export const getDeviceInfo = (req: Request<unknown>): DeviceInfo => {
    const { ip, body, headers } = req;

    return {
        ip: String(headers['x-forwarded-for'] ?? ip ?? req.connection.remoteAddress ?? 'unknown'),
        device: body?.device ?? headers['x-device'] ?? 'unknown',
        userAgent: headers['user-agent'] ?? 'unknown',
    }
}