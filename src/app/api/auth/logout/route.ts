import { NextResponse } from "next/server";
import { ServiceContainer } from "@/container/ServiceContainer";

const authService = ServiceContainer.getAuthService();
const cookieService = ServiceContainer.getCookieService();

export async function POST() {

    try {

        await authService.logout();

        const response = NextResponse.json(
            {
                success: true,
                message: "Logout Successful"
            }
        );

        cookieService.clearTokens(response);

        return response;

    } catch (error) {

        console.error("Logout Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Logout Failed"
            },
            {
                status: 500
            }
        );

    }

}