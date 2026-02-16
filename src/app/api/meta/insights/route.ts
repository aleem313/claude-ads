import { NextRequest, NextResponse } from "next/server";
import {
  getAccountInsights,
  getCampaignInsights,
  getAdSetInsights,
} from "@/lib/meta-api";

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const level = params.get("level") || "account";
    const entityId = params.get("entity_id");
    const since = params.get("since");
    const until = params.get("until");
    const timeIncrement = params.get("time_increment") || undefined;
    const accountId = params.get("account_id") || undefined;

    const insightParams = {
      time_range:
        since && until ? { since, until } : undefined,
      time_increment: timeIncrement,
    };

    let insights;

    switch (level) {
      case "campaign":
        if (!entityId) {
          return NextResponse.json(
            { error: "entity_id is required for campaign level" },
            { status: 400 }
          );
        }
        insights = await getCampaignInsights(entityId, insightParams);
        break;
      case "adset":
        if (!entityId) {
          return NextResponse.json(
            { error: "entity_id is required for adset level" },
            { status: 400 }
          );
        }
        insights = await getAdSetInsights(entityId, insightParams);
        break;
      default:
        insights = await getAccountInsights(insightParams, accountId);
    }

    return NextResponse.json({ data: insights });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch insights";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
