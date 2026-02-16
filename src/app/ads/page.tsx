"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Search, Pause, Play, AlertCircle } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { PageSkeleton } from "@/components/loading";
import { formatDate } from "@/lib/utils";
import type { MetaAd } from "@/types/meta";

export default function AdsPage() {
  const [ads, setAds] = useState<MetaAd[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  async function fetchAds() {
    try {
      const res = await fetch("/api/meta/ads");
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAds(data.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load ads");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAds();
  }, []);

  async function toggleAdStatus(ad: MetaAd) {
    setActionLoading(ad.id);
    try {
      const newStatus = ad.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
      await fetch("/api/meta/ads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ad_id: ad.id, status: newStatus }),
      });
      await fetchAds();
    } catch {
      // ignore
    } finally {
      setActionLoading(null);
    }
  }

  if (loading) return <PageSkeleton />;

  const filtered = ads.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ads</h1>
          <p className="text-gray-500 mt-1">
            {ads.length} ad{ads.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link
          href="/ads/new"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Ad
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span className="text-sm text-red-700">{error}</span>
        </div>
      )}

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search ads..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Ad Name
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Status
                </th>
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                  Creative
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
              {filtered.map((ad) => (
                <tr key={ad.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {ad.name}
                    </div>
                    <div className="text-xs text-gray-500">ID: {ad.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={ad.status} />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {ad.creative?.title || ad.creative?.body || "No creative info"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 text-right">
                    {formatDate(ad.created_time)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => toggleAdStatus(ad)}
                      disabled={actionLoading === ad.id}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                      title={ad.status === "ACTIVE" ? "Pause" : "Activate"}
                    >
                      {ad.status === "ACTIVE" ? (
                        <Pause className="w-4 h-4 text-yellow-600" />
                      ) : (
                        <Play className="w-4 h-4 text-green-600" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    {search
                      ? "No ads match your search."
                      : "No ads yet. Create your first ad!"}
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
