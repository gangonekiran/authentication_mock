import { NextResponse } from "next/server";
import { AuthConfig } from "@/config/auth";

export class CookieService {

    private readonly accessTokenCookieName =
        `${AuthConfig.cookie.prefix}_${AuthConfig.cookie.accessToken}`;

    private readonly refreshTokenCookieName =
        `${AuthConfig.cookie.prefix}_${AuthConfig.cookie.refreshToken}`;

    /**
     * Store Access & Refresh Tokens
     */
    setTokens(
        response: NextResponse,
        accessToken: string,
        refreshToken: string
    ): void {

        this.setAccessToken(response, accessToken);

        this.setRefreshToken(response, refreshToken);

    }

    /**
     * Store Access Token
     */
    setAccessToken(
        response: NextResponse,
        token: string
    ): void {

        response.cookies.set(
            this.accessTokenCookieName,
            token,
            {
                httpOnly: AuthConfig.cookie.httpOnly,
                secure: AuthConfig.cookie.secure,
                sameSite: AuthConfig.cookie.sameSite,
                path: AuthConfig.cookie.path,
                maxAge: AuthConfig.cookie.accessTokenMaxAge
            }
        );

    }

    /**
     * Store Refresh Token
     */
    setRefreshToken(
        response: NextResponse,
        token: string
    ): void {

        response.cookies.set(
            this.refreshTokenCookieName,
            token,
            {
                httpOnly: AuthConfig.cookie.httpOnly,
                secure: AuthConfig.cookie.secure,
                sameSite: AuthConfig.cookie.sameSite,
                path: AuthConfig.cookie.path,
                maxAge: AuthConfig.cookie.refreshTokenMaxAge
            }
        );

    }

    /**
     * Remove Authentication Cookies
     */
    clearTokens(
        response: NextResponse
    ): void {

        response.cookies.delete(
            this.accessTokenCookieName
        );

        response.cookies.delete(
            this.refreshTokenCookieName
        );

    }

    /**
 * Access Token Cookie Name
 */
    getAccessTokenCookieName(): string {

        return `${AuthConfig.cookie.prefix}_${AuthConfig.cookie.accessToken}`;

    }

    /**
     * Refresh Token Cookie Name
     */
    getRefreshTokenCookieName(): string {

        return `${AuthConfig.cookie.prefix}_${AuthConfig.cookie.refreshToken}`;

    }

}