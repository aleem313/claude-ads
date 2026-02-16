import { NextRequest, NextResponse } from "next/server";
import { getAdSets, createAdSet, updateAdSet } from "@/lib/meta-api";

export async function GET(request: NextRequest) {
  try {
    const accountId = request.nextUrl.searchParams.get("account_id") || undefined;
    const adSets = await getAdSets(accountId);
    return NextResponse.json({ data: adSets });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch ad sets";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { account_id, ...params } = body;
    const result = await createAdSet(params, account_id);
    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create ad set";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { adset_id, ...params } = body;
    if (!adset_id) {
      return NextResponse.json(
        { error: "adset_id is required" },
        { status: 400 }
      );
    }
    const result = await updateAdSet(adset_id, params);
    return NextResponse.json({ data: result });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update ad set";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
