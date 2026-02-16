import type {
  MetaAdAccount,
  MetaCampaign,
  MetaAdSet,
  MetaAd,
  MetaInsight,
  MetaInsightParams,
  CreateCampaignParams,
  CreateAdSetParams,
  CreateAdParams,
} from "@/types/meta";

const META_API_BASE = "https://graph.facebook.com/v21.0";

function getAccessToken(): string {
  const token = process.env.META_ACCESS_TOKEN;
  if (!token) {
    throw new Error("META_ACCESS_TOKEN is not configured");
  }
  return token;
}

function getAdAccountId(): string {
  const id = process.env.META_AD_ACCOUNT_ID;
  if (!id) {
    throw new Error("META_AD_ACCOUNT_ID is not configured");
  }
  return id;
}

async function metaFetch<T>(
  endpoint: string,
  options?: RequestInit & { params?: Record<string, string> }
): Promise<T> {
  const token = getAccessToken();
  const url = new URL(`${META_API_BASE}${endpoint}`);
  url.searchParams.set("access_token", token);

  if (options?.params) {
    for (const [key, value] of Object.entries(options.params)) {
      url.searchParams.set(key, value);
    }
  }

  const { params: _, ...fetchOptions } = options || {};

  const response = await fetch(url.toString(), {
    ...fetchOptions,
    headers: {
      "Content-Type": "application/json",
      ...fetchOptions?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      error?.error?.message || `Meta API error: ${response.status}`
    );
  }

  return response.json();
}

// ─── Ad Accounts ─────────────────────────────────────────────────────────────

export async function getAdAccounts(): Promise<MetaAdAccount[]> {
  const result = await metaFetch<{ data: MetaAdAccount[] }>("/me/adaccounts", {
    params: {
      fields:
        "id,name,account_id,account_status,currency,timezone_name,amount_spent,balance,business_name",
    },
  });
  return result.data;
}

export async function getAdAccount(accountId: string): Promise<MetaAdAccount> {
  return metaFetch<MetaAdAccount>(`/${accountId}`, {
    params: {
      fields:
        "id,name,account_id,account_status,currency,timezone_name,amount_spent,balance,business_name",
    },
  });
}

// ─── Campaigns ───────────────────────────────────────────────────────────────

export async function getCampaigns(
  accountId?: string
): Promise<MetaCampaign[]> {
  const actId = accountId || getAdAccountId();
  const result = await metaFetch<{ data: MetaCampaign[] }>(
    `/${actId}/campaigns`,
    {
      params: {
        fields:
          "id,name,status,objective,daily_budget,lifetime_budget,budget_remaining,start_time,stop_time,created_time,updated_time,buying_type,special_ad_categories",
        limit: "100",
      },
    }
  );
  return result.data;
}

export async function getCampaign(campaignId: string): Promise<MetaCampaign> {
  return metaFetch<MetaCampaign>(`/${campaignId}`, {
    params: {
      fields:
        "id,name,status,objective,daily_budget,lifetime_budget,budget_remaining,start_time,stop_time,created_time,updated_time,buying_type,special_ad_categories",
    },
  });
}

export async function createCampaign(
  params: CreateCampaignParams,
  accountId?: string
): Promise<{ id: string }> {
  const actId = accountId || getAdAccountId();
  return metaFetch<{ id: string }>(`/${actId}/campaigns`, {
    method: "POST",
    body: JSON.stringify({
      ...params,
      status: params.status || "PAUSED",
      special_ad_categories: params.special_ad_categories || [],
    }),
  });
}

export async function updateCampaign(
  campaignId: string,
  params: Partial<CreateCampaignParams>
): Promise<{ success: boolean }> {
  return metaFetch<{ success: boolean }>(`/${campaignId}`, {
    method: "POST",
    body: JSON.stringify(params),
  });
}

export async function deleteCampaign(
  campaignId: string
): Promise<{ success: boolean }> {
  return metaFetch<{ success: boolean }>(`/${campaignId}`, {
    method: "DELETE",
  });
}

// ─── Ad Sets ─────────────────────────────────────────────────────────────────

export async function getAdSets(accountId?: string): Promise<MetaAdSet[]> {
  const actId = accountId || getAdAccountId();
  const result = await metaFetch<{ data: MetaAdSet[] }>(`/${actId}/adsets`, {
    params: {
      fields:
        "id,name,campaign_id,status,daily_budget,lifetime_budget,bid_amount,billing_event,optimization_goal,targeting,start_time,end_time,created_time",
      limit: "100",
    },
  });
  return result.data;
}

export async function getAdSet(adSetId: string): Promise<MetaAdSet> {
  return metaFetch<MetaAdSet>(`/${adSetId}`, {
    params: {
      fields:
        "id,name,campaign_id,status,daily_budget,lifetime_budget,bid_amount,billing_event,optimization_goal,targeting,start_time,end_time,created_time",
    },
  });
}

export async function createAdSet(
  params: CreateAdSetParams,
  accountId?: string
): Promise<{ id: string }> {
  const actId = accountId || getAdAccountId();
  return metaFetch<{ id: string }>(`/${actId}/adsets`, {
    method: "POST",
    body: JSON.stringify({
      ...params,
      status: params.status || "PAUSED",
    }),
  });
}

export async function updateAdSet(
  adSetId: string,
  params: Partial<CreateAdSetParams>
): Promise<{ success: boolean }> {
  return metaFetch<{ success: boolean }>(`/${adSetId}`, {
    method: "POST",
    body: JSON.stringify(params),
  });
}

// ─── Ads ─────────────────────────────────────────────────────────────────────

export async function getAds(accountId?: string): Promise<MetaAd[]> {
  const actId = accountId || getAdAccountId();
  const result = await metaFetch<{ data: MetaAd[] }>(`/${actId}/ads`, {
    params: {
      fields:
        "id,name,adset_id,campaign_id,status,creative{id,name,title,body,image_url,thumbnail_url,link_url,call_to_action_type},created_time",
      limit: "100",
    },
  });
  return result.data;
}

export async function getAd(adId: string): Promise<MetaAd> {
  return metaFetch<MetaAd>(`/${adId}`, {
    params: {
      fields:
        "id,name,adset_id,campaign_id,status,creative{id,name,title,body,image_url,thumbnail_url,link_url,call_to_action_type},created_time",
    },
  });
}

export async function createAd(
  params: CreateAdParams,
  accountId?: string
): Promise<{ id: string }> {
  const actId = accountId || getAdAccountId();
  return metaFetch<{ id: string }>(`/${actId}/ads`, {
    method: "POST",
    body: JSON.stringify({
      ...params,
      status: params.status || "PAUSED",
    }),
  });
}

export async function updateAd(
  adId: string,
  params: Partial<CreateAdParams & { status: string }>
): Promise<{ success: boolean }> {
  return metaFetch<{ success: boolean }>(`/${adId}`, {
    method: "POST",
    body: JSON.stringify(params),
  });
}

// ─── Insights ────────────────────────────────────────────────────────────────

const DEFAULT_INSIGHT_FIELDS = [
  "impressions",
  "clicks",
  "spend",
  "reach",
  "cpc",
  "cpm",
  "ctr",
  "cpp",
  "frequency",
  "actions",
  "cost_per_action_type",
  "conversions",
].join(",");

export async function getAccountInsights(
  params?: MetaInsightParams,
  accountId?: string
): Promise<MetaInsight[]> {
  const actId = accountId || getAdAccountId();
  const queryParams: Record<string, string> = {
    fields: params?.fields?.join(",") || DEFAULT_INSIGHT_FIELDS,
  };

  if (params?.time_range) {
    queryParams.time_range = JSON.stringify(params.time_range);
  }
  if (params?.time_increment) {
    queryParams.time_increment = params.time_increment;
  }
  if (params?.breakdowns) {
    queryParams.breakdowns = params.breakdowns.join(",");
  }

  const result = await metaFetch<{ data: MetaInsight[] }>(
    `/${actId}/insights`,
    { params: queryParams }
  );
  return result.data;
}

export async function getCampaignInsights(
  campaignId: string,
  params?: MetaInsightParams
): Promise<MetaInsight[]> {
  const queryParams: Record<string, string> = {
    fields: params?.fields?.join(",") || DEFAULT_INSIGHT_FIELDS,
  };

  if (params?.time_range) {
    queryParams.time_range = JSON.stringify(params.time_range);
  }
  if (params?.time_increment) {
    queryParams.time_increment = params.time_increment;
  }

  const result = await metaFetch<{ data: MetaInsight[] }>(
    `/${campaignId}/insights`,
    { params: queryParams }
  );
  return result.data;
}

export async function getAdSetInsights(
  adSetId: string,
  params?: MetaInsightParams
): Promise<MetaInsight[]> {
  const queryParams: Record<string, string> = {
    fields: params?.fields?.join(",") || DEFAULT_INSIGHT_FIELDS,
  };

  if (params?.time_range) {
    queryParams.time_range = JSON.stringify(params.time_range);
  }
  if (params?.time_increment) {
    queryParams.time_increment = params.time_increment;
  }

  const result = await metaFetch<{ data: MetaInsight[] }>(
    `/${adSetId}/insights`,
    { params: queryParams }
  );
  return result.data;
}

// ─── Suggestions & Recommendations ──────────────────────────────────────────

export interface AdSuggestion {
  type: "budget" | "targeting" | "creative" | "schedule" | "general";
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
}

export function generateSuggestions(
  campaigns: MetaCampaign[],
  insights: MetaInsight[]
): AdSuggestion[] {
  const suggestions: AdSuggestion[] = [];

  // Analyze spend efficiency
  for (const insight of insights) {
    const ctr = parseFloat(insight.ctr || "0");
    const cpc = parseFloat(insight.cpc || "0");
    const spend = parseFloat(insight.spend || "0");

    if (ctr < 1 && spend > 0) {
      suggestions.push({
        type: "creative",
        title: "Low Click-Through Rate",
        description: `CTR is ${ctr.toFixed(2)}% which is below the 1% benchmark. Consider refreshing ad creatives, testing new headlines, or refining your audience targeting.`,
        impact: "high",
      });
    }

    if (cpc > 2 && spend > 10) {
      suggestions.push({
        type: "budget",
        title: "High Cost Per Click",
        description: `CPC is $${cpc.toFixed(2)}. Consider broadening your audience, improving ad relevance, or adjusting bid strategy to reduce costs.`,
        impact: "medium",
      });
    }

    const frequency = parseFloat(insight.frequency || "0");
    if (frequency > 3) {
      suggestions.push({
        type: "targeting",
        title: "High Ad Frequency",
        description: `Frequency is ${frequency.toFixed(1)}. Your audience is seeing ads too often, which can cause ad fatigue. Expand your audience or rotate creatives.`,
        impact: "high",
      });
    }
  }

  // Analyze campaign status
  const pausedCampaigns = campaigns.filter((c) => c.status === "PAUSED");
  if (pausedCampaigns.length > campaigns.length / 2) {
    suggestions.push({
      type: "general",
      title: "Many Paused Campaigns",
      description: `${pausedCampaigns.length} of ${campaigns.length} campaigns are paused. Review and either reactivate or archive old campaigns to keep your account organized.`,
      impact: "low",
    });
  }

  // Budget recommendations
  for (const campaign of campaigns) {
    if (campaign.status === "ACTIVE" && campaign.budget_remaining) {
      const remaining = parseFloat(campaign.budget_remaining) / 100;
      const daily = parseFloat(campaign.daily_budget || "0") / 100;
      if (daily > 0 && remaining < daily * 2) {
        suggestions.push({
          type: "budget",
          title: `Low Budget: ${campaign.name}`,
          description: `Campaign "${campaign.name}" has less than 2 days of budget remaining ($${remaining.toFixed(2)}). Consider increasing the budget to avoid disruption.`,
          impact: "high",
        });
      }
    }
  }

  if (suggestions.length === 0) {
    suggestions.push({
      type: "general",
      title: "Looking Good!",
      description:
        "Your campaigns appear to be performing within normal parameters. Keep monitoring and testing new creatives regularly.",
      impact: "low",
    });
  }

  return suggestions;
}
