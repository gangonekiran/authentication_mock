import { AuthProviderType } from "@/auth/enums/AuthProviderType";

export interface IAuthConfig {

    provider: AuthProviderType;

    mockMode: boolean;

    jwt: {
        issuer: string;
        audience: string;
        accessTokenExpiry: string;
        refreshTokenExpiry: string;
        secret: string;
    };

    cookie: {
        prefix: string;
        accessToken: string;
        refreshToken: string;
        accessTokenMaxAge: number;
        refreshTokenMaxAge: number;
        secure: boolean;
        sameSite: "lax";
        httpOnly: boolean;
        path: string;
    };

    okta: {
        issuer: string;
        clientId: string;
        clientSecret: string;
        redirectUri: string;
    };

}

export const AuthConfig: IAuthConfig = {

    provider: AuthProviderType.MOCK,

    mockMode: true,

    jwt: {
        issuer: "authentication-framework",
        audience: "application-users",
        accessTokenExpiry: "15m",
        refreshTokenExpiry: "7d",
        secret:
            process.env.JWT_SECRET ??
            "change-this-secret-in-production"
    },

    cookie: {
        prefix: "auth",
        accessToken: "access_token",
        refreshToken: "refresh_token",
        accessTokenMaxAge: 60 * 15,
        refreshTokenMaxAge: 60 * 60 * 24 * 7,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        httpOnly: true,
        path: "/"
    },

    okta: {
        issuer: process.env.OKTA_ISSUER ?? "",
        clientId: process.env.OKTA_CLIENT_ID ?? "",
        clientSecret: process.env.OKTA_CLIENT_SECRET ?? "",
        redirectUri:
            process.env.OKTA_REDIRECT_URI ??
            "http://localhost:3000/api/auth/callback"
    }

};