export type OAuthPayload = {
    provider: string;
    providerId: string;
    email: string;
    name: string | null;
    avatar: string | null;
}