import { NextRequest, NextResponse } from "next/server";
import { getAds, createAd, updateAd } from "@/lib/meta-api";

export async function GET(request: NextRequest) {
  try {
    const accountId = request.nextUrl.searchParams.get("account_id") || undefined;
    const ads = await getAds(accountId);
    return NextResponse.json({ data: ads });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch ads";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { account_id, ...params } = body;
    const result = await createAd(params, account_id);
    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create ad";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { ad_id, ...params } = body;
    if (!ad_id) {
      return NextResponse.json(
        { error: "ad_id is required" },
        { status: 400 }
      );
    }
    const result = await updateAd(ad_id, params);
    return NextResponse.json({ data: result });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update ad";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
