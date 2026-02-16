"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import {
  CAMPAIGN_OBJECTIVES,
  type CampaignObjective,
} from "@/types/meta";

export default function NewCampaignPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [objective, setObjective] = useState<CampaignObjective>("OUTCOME_TRAFFIC");
  const [budgetType, setBudgetType] = useState<"daily" | "lifetime">("daily");
  const [budget, setBudget] = useState("");
  const [specialAdCategories, setSpecialAdCategories] = useState<string[]>([]);
  const [status, setStatus] = useState("PAUSED");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const budgetCents = (parseFloat(budget) * 100).toString();
      const res = await fetch("/api/meta/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          objective,
          status,
          special_ad_categories: specialAdCategories,
          ...(budgetType === "daily"
            ? { daily_budget: budgetCents }
            : { lifetime_budget: budgetCents }),
        }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      router.push("/campaigns");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create campaign");
    } finally {
      setLoading(false);
    }
  }

  const specialCategories = [
    "CREDIT",
    "EMPLOYMENT",
    "HOUSING",
    "SOCIAL_ISSUES_ELECTIONS_POLITICS",
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/campaigns"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Create Campaign
          </h1>
          <p className="text-gray-500 mt-1">
            Set up a new advertising campaign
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
          <h2 className="text-lg font-semibold text-gray-900">
            Campaign Details
          </h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Campaign Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Summer Sale 2026"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Objective
            </label>
            <select
              value={objective}
              onChange={(e) =>
                setObjective(e.target.value as CampaignObjective)
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {Object.entries(CAMPAIGN_OBJECTIVES).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Initial Status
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
          <h2 className="text-lg font-semibold text-gray-900">Budget</h2>

          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="budgetType"
                checked={budgetType === "daily"}
                onChange={() => setBudgetType("daily")}
                className="text-blue-600"
              />
              <span className="text-sm text-gray-700">Daily Budget</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="budgetType"
                checked={budgetType === "lifetime"}
                onChange={() => setBudgetType("lifetime")}
                className="text-blue-600"
              />
              <span className="text-sm text-gray-700">Lifetime Budget</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {budgetType === "daily" ? "Daily" : "Lifetime"} Budget (USD)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                $
              </span>
              <input
                type="number"
                required
                min="1"
                step="0.01"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="20.00"
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Special Ad Categories
          </h2>
          <p className="text-sm text-gray-500">
            Select any that apply to your campaign. This is required by Meta for
            certain ad types.
          </p>
          <div className="space-y-2">
            {specialCategories.map((cat) => (
              <label key={cat} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={specialAdCategories.includes(cat)}
                  onChange={(e) =>
                    setSpecialAdCategories((prev) =>
                      e.target.checked
                        ? [...prev, cat]
                        : prev.filter((c) => c !== cat)
                    )
                  }
                  className="text-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">
                  {cat.replace(/_/g, " ")}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link
            href="/campaigns"
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading || !name || !budget}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Create Campaign
          </button>
        </div>
      </form>
    </div>
  );
}
