import { NextRequest, NextResponse } from "next/server";
import { TokenService } from "@/auth/services/TokenService";
import { CookieService } from "@/auth/services/CookieService";

const tokenService = new TokenService();
const cookieService = new CookieService();

export async function POST(request: NextRequest) {

    try {

        const refreshToken = request.cookies.get(
            cookieService.getRefreshTokenCookieName()
        )?.value;

        if (!refreshToken) {

            return NextResponse.json(
                {
                    success: false,
                    message: "Refresh Token Missing"
                },
                {
                    status: 401
                }
            );

        }

        const payload =
            await tokenService.verifyRefreshToken(refreshToken);

        const accessToken =
            await tokenService.generateAccessToken({

                id: payload.id as string,

                username: payload.username as string,

                email: "",

                firstName: "",

                lastName: "",

                roles: [],

                permissions: [],

                isAuthenticated: true

            });

        const response = NextResponse.json({

            success: true,

            message: "Access Token Refreshed"

        });

        cookieService.setAccessToken(
            response,
            accessToken
        );

        return response;

    } catch (error) {

        console.error("Refresh Token Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Invalid Refresh Token"
            },
            {
                status: 401
            }
        );

    }

}