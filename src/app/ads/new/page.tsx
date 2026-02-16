"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import type { MetaCampaign, MetaAdSet } from "@/types/meta";

export default function NewAdPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [campaigns, setCampaigns] = useState<MetaCampaign[]>([]);
  const [adSets, setAdSets] = useState<MetaAdSet[]>([]);

  const [name, setName] = useState("");
  const [adSetId, setAdSetId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [callToAction, setCallToAction] = useState("LEARN_MORE");
  const [status, setStatus] = useState("PAUSED");

  useEffect(() => {
    async function loadData() {
      const [campaignsRes, adSetsRes] = await Promise.all([
        fetch("/api/meta/campaigns"),
        fetch("/api/meta/adsets"),
      ]);
      const campaignsData = await campaignsRes.json();
      const adSetsData = await adSetsRes.json();
      setCampaigns(campaignsData.data || []);
      setAdSets(adSetsData.data || []);
    }
    loadData();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/meta/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          adset_id: adSetId,
          status,
          creative: {
            title,
            body,
            link_url: linkUrl,
            call_to_action_type: callToAction,
          },
        }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);
      router.push("/ads");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create ad");
    } finally {
      setLoading(false);
    }
  }

  const ctaOptions = [
    "LEARN_MORE",
    "SHOP_NOW",
    "SIGN_UP",
    "BOOK_TRAVEL",
    "CONTACT_US",
    "DOWNLOAD",
    "GET_OFFER",
    "GET_QUOTE",
    "SUBSCRIBE",
    "WATCH_MORE",
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/ads"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Ad</h1>
          <p className="text-gray-500 mt-1">
            Design and launch a new ad
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
          <h2 className="text-lg font-semibold text-gray-900">Ad Setup</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ad Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Summer Sale - Image Ad"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ad Set
            </label>
            <select
              required
              value={adSetId}
              onChange={(e) => setAdSetId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select an ad set...</option>
              {adSets.map((adSet) => {
                const campaign = campaigns.find(
                  (c) => c.id === adSet.campaign_id
                );
                return (
                  <option key={adSet.id} value={adSet.id}>
                    {adSet.name}
                    {campaign ? ` (${campaign.name})` : ""}
                  </option>
                );
              })}
            </select>
            {adSets.length === 0 && (
              <p className="text-xs text-gray-500 mt-1">
                No ad sets found. Create a campaign with an ad set first.
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="PAUSED">Paused (review before launching)</option>
              <option value="ACTIVE">Active (launch immediately)</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
          <h2 className="text-lg font-semibold text-gray-900">Ad Creative</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Headline
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., 50% Off This Weekend Only"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Body Text
            </label>
            <textarea
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              placeholder="Describe your offer or product..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Link URL
            </label>
            <input
              type="url"
              required
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://yourwebsite.com/landing-page"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Call to Action
            </label>
            <select
              value={callToAction}
              onChange={(e) => setCallToAction(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {ctaOptions.map((cta) => (
                <option key={cta} value={cta}>
                  {cta.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Preview</h2>
          <div className="border border-gray-200 rounded-lg overflow-hidden max-w-sm">
            <div className="bg-gray-100 h-48 flex items-center justify-center text-gray-400 text-sm">
              Image Preview
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-2">
                {body || "Ad body text..."}
              </p>
              <h3 className="font-semibold text-gray-900">
                {title || "Headline..."}
              </h3>
              {linkUrl && (
                <p className="text-xs text-gray-500 mt-1 truncate">
                  {linkUrl}
                </p>
              )}
              <div className="mt-3">
                <span className="inline-block bg-blue-600 text-white text-sm px-4 py-1.5 rounded">
                  {callToAction.replace(/_/g, " ")}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link
            href="/ads"
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading || !name || !adSetId || !title || !body || !linkUrl}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Create Ad
          </button>
        </div>
      </form>
    </div>
  );
}
