"use client";

import { useEffect, useState } from "react";
import {
  Lightbulb,
  AlertCircle,
  DollarSign,
  Target,
  Palette,
  Clock,
  TrendingUp,
} from "lucide-react";
import { PageSkeleton } from "@/components/loading";
import type { AdSuggestion } from "@/lib/meta-api";

const iconMap: Record<string, React.ReactNode> = {
  budget: <DollarSign className="w-5 h-5" />,
  targeting: <Target className="w-5 h-5" />,
  creative: <Palette className="w-5 h-5" />,
  schedule: <Clock className="w-5 h-5" />,
  general: <TrendingUp className="w-5 h-5" />,
};

export default function SuggestionsPage() {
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

        const [campaignsRes, insightsRes] = await Promise.all([
          fetch("/api/meta/campaigns"),
          fetch(`/api/meta/insights?since=${since}&until=${until}`),
        ]);

        const campaignsData = await campaignsRes.json();
        const insightsData = await insightsRes.json();

        if (campaignsData.error) throw new Error(campaignsData.error);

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
        setError(
          err instanceof Error ? err.message : "Failed to load suggestions"
        );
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
            <h3 className="font-semibold text-red-800">Error</h3>
            <p className="text-sm text-red-600 mt-1">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const highImpact = suggestions.filter((s) => s.impact === "high");
  const mediumImpact = suggestions.filter((s) => s.impact === "medium");
  const lowImpact = suggestions.filter((s) => s.impact === "low");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Lightbulb className="w-7 h-7 text-yellow-500" />
          Suggestions & Recommendations
        </h1>
        <p className="text-gray-500 mt-1">
          AI-powered suggestions to improve your ad performance
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-red-700">
            {highImpact.length}
          </div>
          <div className="text-sm text-red-600">High Impact</div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-yellow-700">
            {mediumImpact.length}
          </div>
          <div className="text-sm text-yellow-600">Medium Impact</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-700">
            {lowImpact.length}
          </div>
          <div className="text-sm text-blue-600">Low Impact</div>
        </div>
      </div>

      {/* Suggestions List */}
      {[
        { title: "High Priority", items: highImpact, color: "red" },
        { title: "Medium Priority", items: mediumImpact, color: "yellow" },
        { title: "Low Priority", items: lowImpact, color: "blue" },
      ].map(
        (group) =>
          group.items.length > 0 && (
            <div key={group.title} className="space-y-3">
              <h2 className="text-lg font-semibold text-gray-900">
                {group.title}
              </h2>
              {group.items.map((suggestion, i) => (
                <div
                  key={i}
                  className={`bg-white rounded-xl border border-gray-200 p-5 shadow-sm border-l-4 ${
                    group.color === "red"
                      ? "border-l-red-400"
                      : group.color === "yellow"
                      ? "border-l-yellow-400"
                      : "border-l-blue-400"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2 rounded-lg ${
                        group.color === "red"
                          ? "bg-red-100 text-red-600"
                          : group.color === "yellow"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {iconMap[suggestion.type] || iconMap.general}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">
                          {suggestion.title}
                        </h3>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            group.color === "red"
                              ? "bg-red-100 text-red-700"
                              : group.color === "yellow"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {suggestion.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {suggestion.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
      )}

      {suggestions.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <Lightbulb className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No suggestions available yet.</p>
          <p className="text-sm mt-1">
            Start running campaigns to get performance recommendations.
          </p>
        </div>
      )}
    </div>
  );
}
