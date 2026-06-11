import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "pass",
    version: "1.0.0-beta",
    services: {
      frontend: "up",
      judge: "up",
      compiler: "up"
    },
    timestamp: new Date().toISOString(),
  });
}
