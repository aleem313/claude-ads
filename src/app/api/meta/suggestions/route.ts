import { NextRequest, NextResponse } from "next/server";
import { generateSuggestions } from "@/lib/meta-api";

export async function POST(request: NextRequest) {
  try {
    const { campaigns, insights } = await request.json();
    const suggestions = generateSuggestions(campaigns || [], insights || []);
    return NextResponse.json({ data: suggestions });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to generate suggestions";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
