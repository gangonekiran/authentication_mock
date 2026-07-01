import { NextRequest, NextResponse } from "next/server";
import { TokenService } from "./auth/services/TokenService";
import { CookieService } from "./auth/services/CookieService";

const tokenService = new TokenService();
const cookieService = new CookieService();

export async function proxy(request: NextRequest) {

    /**
     * Public Routes
     */
    const publicRoutes = [
        "/login",
        "/api/auth/login",
        "/api/auth/callback",
        "/api/mock-okta",
        "/favicon.ico"
    ];

    const pathname = request.nextUrl.pathname;

    // Allow public routes
    if (publicRoutes.some(route => pathname.startsWith(route))) {
        return NextResponse.next();
    }

    /**
     * Read Access Token
     */
    const accessToken =
        request.cookies.get(
            cookieService.getAccessTokenCookieName()
        )?.value;

    // No Token -> Redirect Login
    if (!accessToken) {

        return NextResponse.redirect(
            new URL("/login", request.url)
        );

    }

    try {

        /**
         * Verify JWT
         */
        await tokenService.verifyAccessToken(accessToken);

        return NextResponse.next();

    } catch (error) {

        console.error("Invalid Token", error);

        return NextResponse.redirect(
            new URL("/login", request.url)
        );

    }

}

export const config = {

    matcher: [

        /*
         * Protect everything except:
         * api/auth/*
         * api/mock-okta
         * _next/*
         * favicon.ico
         */

        "/((?!api/auth|api/mock-okta|_next/static|_next/image|favicon.ico).*)",

    ]

};