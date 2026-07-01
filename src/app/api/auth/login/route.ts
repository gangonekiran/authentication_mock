import { NextRequest, NextResponse } from "next/server";
import { ServiceContainer } from "@/container/ServiceContainer";

const authService =
    ServiceContainer.getAuthService();

const cookieService =
    ServiceContainer.getCookieService();

export async function POST(request: NextRequest) {
    try {

        const body = await request.json();
        const loginResponse = await authService.login(body);
        if (!loginResponse.success || !loginResponse.session) {
            return NextResponse.json(
                {
                    success: false,
                    message: loginResponse.message
                },
                {
                    status: 401
                }
            );
        }

        const response = NextResponse.json({
            success: true,
            message: loginResponse.message,
            user: loginResponse.session.user
        });

        cookieService.setTokens(
            response,
            loginResponse.session.accessToken,
            loginResponse.session.refreshToken
        );

        return response;

    } catch (error) {

        console.error(error);
        return NextResponse.json(
            {
                success: false,
                message: "Internal Server Error"
            },
            {
                status: 500
            }
        );
    }
}