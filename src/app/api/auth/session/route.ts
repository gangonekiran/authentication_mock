import { NextRequest, NextResponse } from "next/server";
import { TokenService } from "@/auth/services/TokenService";
import { CookieService } from "@/auth/services/CookieService";

const tokenService = new TokenService();
const cookieService = new CookieService();

export async function GET(request: NextRequest) {

    try {

        // Read Access Token from Cookie
        const accessToken = request.cookies.get(
            cookieService.getAccessTokenCookieName()
        )?.value;

        if (!accessToken) {

            return NextResponse.json(
                {
                    authenticated: false,
                    message: "Access token not found."
                },
                {
                    status: 401
                }
            );

        }

        // Verify JWT
        const user =
            await tokenService.verifyAccessToken(accessToken);

        return NextResponse.json(
            {
                authenticated: true,
                user
            },
            {
                status: 200
            }
        );

    } catch (error) {

        console.error("Session API Error:", error);

        return NextResponse.json(
            {
                authenticated: false,
                message: "Invalid or expired access token."
            },
            {
                status: 401
            }
        );

    }

}