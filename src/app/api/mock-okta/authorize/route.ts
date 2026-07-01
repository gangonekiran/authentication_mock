import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {

    const redirectUri =
        request.nextUrl.searchParams.get("redirect_uri");

    if (!redirectUri) {

        return NextResponse.json(
            {
                error: "redirect_uri is required"
            },
            {
                status: 400
            }
        );

    }

    const authorizationCode = crypto.randomUUID();

    const callbackUrl =
        `${redirectUri}?code=${authorizationCode}`;

    return NextResponse.redirect(callbackUrl);

}