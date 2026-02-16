"use client";

import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { AlertCircle, Download } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { PageSkeleton } from "@/components/loading";
import {
  formatCurrency,
  formatNumber,
  formatPercent,
  formatDate,
} from "@/lib/utils";
import type { MetaInsight, MetaCampaign } from "@/types/meta";

const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#6366f1"];

export default function ReportsPage() {
  const [insights, setInsights] = useState<MetaInsight[]>([]);
  const [dailyData, setDailyData] = useState<MetaInsight[]>([]);
  const [campaigns, setCampaigns] = useState<MetaCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({ days: 30 });

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const today = new Date();
        const startDate = new Date(today);
        startDate.setDate(startDate.getDate() - dateRange.days);
        const since = startDate.toISOString().split("T")[0];
        const until = today.toISOString().split("T")[0];

        const [insightsRes, dailyRes, campaignsRes] = await Promise.all([
          fetch(`/api/meta/insights?since=${since}&until=${until}`),
          fetch(
            `/api/meta/insights?since=${since}&until=${until}&time_increment=1`
          ),
          fetch("/api/meta/campaigns"),
        ]);

        const insightsData = await insightsRes.json();
        const dailyInsightsData = await dailyRes.json();
        const campaignsData = await campaignsRes.json();

        if (insightsData.error) throw new Error(insightsData.error);

        setInsights(insightsData.data || []);
        setDailyData(dailyInsightsData.data || []);
        setCampaigns(campaignsData.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load reports");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [dateRange]);

  if (loading) return <PageSkeleton />;

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-6 h-6 text-red-500" />
          <div>
            <h3 className="font-semibold text-red-800">Error</h3>
            <p className="text-sm text-red-600 mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const totals = insights[0] || {};

  const chartData = dailyData.map((d) => ({
    date: d.date_start,
    spend: parseFloat(d.spend || "0"),
    impressions: parseInt(d.impressions || "0"),
    clicks: parseInt(d.clicks || "0"),
    reach: parseInt(d.reach || "0"),
    ctr: parseFloat(d.ctr || "0"),
    cpc: parseFloat(d.cpc || "0"),
    cpm: parseFloat(d.cpm || "0"),
  }));

  // Campaign status distribution
  const statusCounts = campaigns.reduce(
    (acc, c) => {
      acc[c.status] = (acc[c.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
  const statusData = Object.entries(statusCounts).map(([name, value]) => ({
    name,
    value,
  }));

  // Actions breakdown
  const actions = totals.actions || [];
  const topActions = actions
    .sort((a, b) => parseInt(b.value) - parseInt(a.value))
    .slice(0, 6)
    .map((a) => ({
      name: a.action_type.replace(/_/g, " "),
      value: parseInt(a.value),
    }));

  function exportCSV() {
    if (dailyData.length === 0) return;
    const headers = [
      "Date",
      "Spend",
      "Impressions",
      "Clicks",
      "Reach",
      "CTR",
      "CPC",
      "CPM",
    ];
    const rows = chartData.map((d) =>
      [d.date, d.spend, d.impressions, d.clicks, d.reach, d.ctr, d.cpc, d.cpm].join(
        ","
      )
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `meta-ads-report-${dateRange.days}days.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-500 mt-1">
            Performance analytics and insights
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange.days}
            onChange={(e) => setDateRange({ days: parseInt(e.target.value) })}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value={7}>Last 7 days</option>
            <option value={14}>Last 14 days</option>
            <option value={30}>Last 30 days</option>
            <option value={60}>Last 60 days</option>
            <option value={90}>Last 90 days</option>
          </select>
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-sm hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Spend"
          value={formatCurrency(totals.spend || "0")}
        />
        <MetricCard
          title="Impressions"
          value={formatNumber(totals.impressions || "0")}
          subtitle={`CPM: ${formatCurrency(totals.cpm || "0")}`}
        />
        <MetricCard
          title="Clicks"
          value={formatNumber(totals.clicks || "0")}
          subtitle={`CPC: ${formatCurrency(totals.cpc || "0")}`}
        />
        <MetricCard
          title="CTR"
          value={formatPercent(totals.ctr || "0")}
          subtitle={`Reach: ${formatNumber(totals.reach || "0")}`}
        />
      </div>

      {/* Spend Over Time */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Spend Over Time
        </h3>
        <ResponsiveContainer width="100%" height={300}>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CPC & CTR Trends */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            CPC & CTR Trends
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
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
              <YAxis yAxisId="left" fontSize={12} tickFormatter={(v) => `$${v}`} />
              <YAxis
                yAxisId="right"
                orientation="right"
                fontSize={12}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any, name: any) => [
                  name === "cpc" ? `$${Number(value).toFixed(2)}` : `${Number(value).toFixed(2)}%`,
                  name === "cpc" ? "CPC" : "CTR",
                ]}
                labelFormatter={(label) => formatDate(String(label))}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="cpc"
                stroke="#3b82f6"
                dot={false}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="ctr"
                stroke="#10b981"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Impressions vs Reach */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Daily Impressions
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
                formatter={(value: any) => [formatNumber(Number(value)), "Impressions"]}
                labelFormatter={(label) => formatDate(String(label))}
              />
              <Bar
                dataKey="impressions"
                fill="#8b5cf6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Campaign Status Distribution */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Campaign Status Distribution
          </h3>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">No campaign data</p>
          )}
        </div>

        {/* Top Actions */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Top Actions
          </h3>
          {topActions.length > 0 ? (
            <div className="space-y-3">
              {topActions.map((action, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 capitalize">
                        {action.name}
                      </span>
                      <span className="font-medium text-gray-900">
                        {formatNumber(action.value)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${(action.value / topActions[0].value) * 100}%`,
                          backgroundColor: COLORS[i % COLORS.length],
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No action data yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
