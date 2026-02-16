import { NextResponse } from "next/server";
import { getAdAccounts } from "@/lib/meta-api";

export async function GET() {
  try {
    const accounts = await getAdAccounts();
    return NextResponse.json({ data: accounts });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch ad accounts";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
