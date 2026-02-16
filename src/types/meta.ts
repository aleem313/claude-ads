export interface MetaAdAccount {
  id: string;
  name: string;
  account_id: string;
  account_status: number;
  currency: string;
  timezone_name: string;
  amount_spent: string;
  balance: string;
  business_name?: string;
}

export interface MetaCampaign {
  id: string;
  name: string;
  status: "ACTIVE" | "PAUSED" | "DELETED" | "ARCHIVED";
  objective: string;
  daily_budget?: string;
  lifetime_budget?: string;
  budget_remaining?: string;
  start_time?: string;
  stop_time?: string;
  created_time: string;
  updated_time: string;
  buying_type: string;
  special_ad_categories: string[];
}

export interface MetaAdSet {
  id: string;
  name: string;
  campaign_id: string;
  status: "ACTIVE" | "PAUSED" | "DELETED" | "ARCHIVED";
  daily_budget?: string;
  lifetime_budget?: string;
  bid_amount?: string;
  billing_event: string;
  optimization_goal: string;
  targeting: MetaTargeting;
  start_time?: string;
  end_time?: string;
  created_time: string;
}

export interface MetaTargeting {
  age_min?: number;
  age_max?: number;
  genders?: number[];
  geo_locations?: {
    countries?: string[];
    cities?: Array<{ key: string; name: string }>;
  };
  interests?: Array<{ id: string; name: string }>;
  behaviors?: Array<{ id: string; name: string }>;
  custom_audiences?: Array<{ id: string; name: string }>;
}

export interface MetaAd {
  id: string;
  name: string;
  adset_id: string;
  campaign_id: string;
  status: "ACTIVE" | "PAUSED" | "DELETED" | "ARCHIVED";
  creative: {
    id: string;
    name?: string;
    title?: string;
    body?: string;
    image_url?: string;
    thumbnail_url?: string;
    link_url?: string;
    call_to_action_type?: string;
  };
  created_time: string;
}

export interface MetaInsight {
  date_start: string;
  date_stop: string;
  impressions: string;
  clicks: string;
  spend: string;
  reach: string;
  cpc: string;
  cpm: string;
  ctr: string;
  cpp: string;
  frequency: string;
  actions?: Array<{
    action_type: string;
    value: string;
  }>;
  cost_per_action_type?: Array<{
    action_type: string;
    value: string;
  }>;
  conversions?: Array<{
    action_type: string;
    value: string;
  }>;
}

export interface MetaInsightParams {
  time_range?: { since: string; until: string };
  time_increment?: string;
  level?: "account" | "campaign" | "adset" | "ad";
  fields?: string[];
  breakdowns?: string[];
}

export interface CreateCampaignParams {
  name: string;
  objective: string;
  status?: string;
  special_ad_categories?: string[];
  daily_budget?: string;
  lifetime_budget?: string;
}

export interface CreateAdSetParams {
  name: string;
  campaign_id: string;
  daily_budget?: string;
  lifetime_budget?: string;
  bid_amount?: string;
  billing_event: string;
  optimization_goal: string;
  targeting: MetaTargeting;
  start_time?: string;
  end_time?: string;
  status?: string;
}

export interface CreateAdParams {
  name: string;
  adset_id: string;
  creative_id?: string;
  status?: string;
  creative?: {
    title: string;
    body: string;
    image_hash?: string;
    link_url: string;
    call_to_action_type?: string;
  };
}

export interface MetaPagination {
  data: unknown[];
  paging?: {
    cursors: { before: string; after: string };
    next?: string;
  };
}

export type CampaignObjective =
  | "OUTCOME_AWARENESS"
  | "OUTCOME_ENGAGEMENT"
  | "OUTCOME_LEADS"
  | "OUTCOME_SALES"
  | "OUTCOME_TRAFFIC"
  | "OUTCOME_APP_PROMOTION";

export const CAMPAIGN_OBJECTIVES: Record<CampaignObjective, string> = {
  OUTCOME_AWARENESS: "Awareness",
  OUTCOME_ENGAGEMENT: "Engagement",
  OUTCOME_LEADS: "Leads",
  OUTCOME_SALES: "Sales",
  OUTCOME_TRAFFIC: "Traffic",
  OUTCOME_APP_PROMOTION: "App Promotion",
};

export const BILLING_EVENTS = [
  "IMPRESSIONS",
  "LINK_CLICKS",
  "PAGE_LIKES",
  "POST_ENGAGEMENT",
] as const;

export const OPTIMIZATION_GOALS = [
  "IMPRESSIONS",
  "LINK_CLICKS",
  "REACH",
  "LANDING_PAGE_VIEWS",
  "LEAD_GENERATION",
  "CONVERSIONS",
  "VALUE",
] as const;
