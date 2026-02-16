"use client";

import { useEffect, useState } from "react";
import {
  DollarSign,
  Eye,
  MousePointerClick,
  Users,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { MetricCard } from "@/components/metric-card";
import { StatusBadge } from "@/components/status-badge";
import { PageSkeleton } from "@/components/loading";
import { formatCurrency, formatNumber, formatPercent, formatDate } from "@/lib/utils";
import type { MetaCampaign, MetaInsight } from "@/types/meta";
import type { AdSuggestion } from "@/lib/meta-api";

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState<MetaCampaign[]>([]);
  const [insights, setInsights] = useState<MetaInsight[]>([]);
  const [dailyInsights, setDailyInsights] = useState<MetaInsight[]>([]);
  const [suggestions, setSuggestions] = useState<AdSuggestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const today = new Date();
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const since = thirtyDaysAgo.toISOString().split("T")[0];
        const until = today.toISOString().split("T")[0];

        const [campaignsRes, insightsRes, dailyRes] = await Promise.all([
          fetch("/api/meta/campaigns"),
          fetch(`/api/meta/insights?since=${since}&until=${until}`),
          fetch(
            `/api/meta/insights?since=${since}&until=${until}&time_increment=1`
          ),
        ]);

        const campaignsData = await campaignsRes.json();
        const insightsData = await insightsRes.json();
        const dailyData = await dailyRes.json();

        if (campaignsData.error) throw new Error(campaignsData.error);

        setCampaigns(campaignsData.data || []);
        setInsights(insightsData.data || []);
        setDailyInsights(dailyData.data || []);

        // Generate suggestions from the data
        const suggestionsRes = await fetch("/api/meta/suggestions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            campaigns: campaignsData.data || [],
            insights: insightsData.data || [],
          }),
        });
        const suggestionsData = await suggestionsRes.json();
        setSuggestions(suggestionsData.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <PageSkeleton />;

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-6 h-6 text-red-500" />
          <div>
            <h3 className="font-semibold text-red-800">Connection Error</h3>
            <p className="text-sm text-red-600 mt-1">{error}</p>
            <p className="text-xs text-red-500 mt-2">
              Make sure your META_ACCESS_TOKEN and META_AD_ACCOUNT_ID are set in
              .env.local
            </p>
          </div>
        </div>
      </div>
    );
  }

  const totals = insights[0] || {};
  const activeCampaigns = campaigns.filter((c) => c.status === "ACTIVE").length;

  const chartData = dailyInsights.map((d) => ({
    date: d.date_start,
    spend: parseFloat(d.spend || "0"),
    impressions: parseInt(d.impressions || "0"),
    clicks: parseInt(d.clicks || "0"),
    ctr: parseFloat(d.ctr || "0"),
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Last 30 days overview &middot; {activeCampaigns} active campaign
          {activeCampaigns !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Spend"
          value={formatCurrency(totals.spend || "0")}
          icon={<DollarSign className="w-5 h-5" />}
        />
        <MetricCard
          title="Impressions"
          value={formatNumber(totals.impressions || "0")}
          icon={<Eye className="w-5 h-5" />}
        />
        <MetricCard
          title="Clicks"
          value={formatNumber(totals.clicks || "0")}
          subtitle={`CTR: ${formatPercent(totals.ctr || "0")}`}
          icon={<MousePointerClick className="w-5 h-5" />}
        />
        <MetricCard
          title="Reach"
          value={formatNumber(totals.reach || "0")}
          subtitle={`Frequency: ${parseFloat(totals.frequency || "0").toFixed(1)}`}
          icon={<Users className="w-5 h-5" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Daily Spend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickFormatter={(v) =>
                  new Date(v).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                }
                fontSize={12}
              />
              <YAxis fontSize={12} tickFormatter={(v) => `$${v}`} />
              <Tooltip
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [`$${Number(value).toFixed(2)}`, "Spend"]}
                labelFormatter={(label) => formatDate(String(label))}
              />
              <Area
                type="monotone"
                dataKey="spend"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Clicks & CTR
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickFormatter={(v) =>
                  new Date(v).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                }
                fontSize={12}
              />
              <YAxis fontSize={12} />
              <Tooltip
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any, name: any) => [
                  name === "clicks" ? formatNumber(Number(value)) : `${Number(value).toFixed(2)}%`,
                  name === "clicks" ? "Clicks" : "CTR",
                ]}
                labelFormatter={(label) => formatDate(String(label))}
              />
              <Bar dataKey="clicks" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            Recommendations
          </h3>
          <div className="space-y-3">
            {suggestions.map((s, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg border-l-4 ${
                  s.impact === "high"
                    ? "bg-red-50 border-red-400"
                    : s.impact === "medium"
                    ? "bg-yellow-50 border-yellow-400"
                    : "bg-blue-50 border-blue-400"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-gray-900">{s.title}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      s.impact === "high"
                        ? "bg-red-100 text-red-700"
                        : s.impact === "medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {s.impact} impact
                  </span>
                </div>
                <p className="text-sm text-gray-600">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Campaigns */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Campaigns
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Campaign
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Objective
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Budget
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {campaigns.slice(0, 10).map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {campaign.name}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={campaign.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {campaign.objective}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 text-right">
                    {campaign.daily_budget
                      ? `${formatCurrency(
                          parseFloat(campaign.daily_budget) / 100
                        )}/day`
                      : campaign.lifetime_budget
                      ? formatCurrency(
                          parseFloat(campaign.lifetime_budget) / 100
                        )
                      : "\u2014"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 text-right">
                    {formatDate(campaign.created_time)}
                  </td>
                </tr>
              ))}
              {campaigns.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    No campaigns found. Create your first campaign to get
                    started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
