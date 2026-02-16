"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search, Pause, Play, Trash2, AlertCircle } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { PageSkeleton } from "@/components/loading";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { MetaCampaign } from "@/types/meta";
import { CAMPAIGN_OBJECTIVES, type CampaignObjective } from "@/types/meta";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<MetaCampaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  async function fetchCampaigns() {
    try {
      const res = await fetch("/api/meta/campaigns");
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setCampaigns(data.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load campaigns");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCampaigns();
  }, []);

  async function toggleStatus(campaign: MetaCampaign) {
    setActionLoading(campaign.id);
    try {
      const newStatus = campaign.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
      await fetch("/api/meta/campaigns", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ campaign_id: campaign.id, status: newStatus }),
      });
      await fetchCampaigns();
    } catch {
      // ignore
    } finally {
      setActionLoading(null);
    }
  }

  async function deleteCampaign(id: string) {
    if (!confirm("Are you sure you want to delete this campaign?")) return;
    setActionLoading(id);
    try {
      await fetch(`/api/meta/campaigns?id=${id}`, { method: "DELETE" });
      await fetchCampaigns();
    } catch {
      // ignore
    } finally {
      setActionLoading(null);
    }
  }

  if (loading) return <PageSkeleton />;

  const filtered = campaigns.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
          <p className="text-gray-500 mt-1">
            {campaigns.length} campaign{campaigns.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link
          href="/campaigns/new"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Campaign
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span className="text-sm text-red-700">{error}</span>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search campaigns..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
        >
          <option value="ALL">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="PAUSED">Paused</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Campaign
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Objective
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Budget
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Remaining
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Created
                </th>
                <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filtered.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {campaign.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      ID: {campaign.id}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={campaign.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {CAMPAIGN_OBJECTIVES[
                      campaign.objective as CampaignObjective
                    ] || campaign.objective}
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
                  <td className="px-6 py-4 text-sm text-gray-600 text-right">
                    {campaign.budget_remaining
                      ? formatCurrency(
                          parseFloat(campaign.budget_remaining) / 100
                        )
                      : "\u2014"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 text-right">
                    {formatDate(campaign.created_time)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toggleStatus(campaign)}
                        disabled={actionLoading === campaign.id}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                        title={
                          campaign.status === "ACTIVE" ? "Pause" : "Activate"
                        }
                      >
                        {campaign.status === "ACTIVE" ? (
                          <Pause className="w-4 h-4 text-yellow-600" />
                        ) : (
                          <Play className="w-4 h-4 text-green-600" />
                        )}
                      </button>
                      <button
                        onClick={() => deleteCampaign(campaign.id)}
                        disabled={actionLoading === campaign.id}
                        className="p-2 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    {search || statusFilter !== "ALL"
                      ? "No campaigns match your filters."
                      : "No campaigns yet. Create your first campaign!"}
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
