import { NextResponse } from "next/server";

export async function GET() {

    return NextResponse.json({
        "framework":"Authentication Framework",
        "version":"1.0.0",
        "provider":"Mock"
    });

}