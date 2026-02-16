"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, RefreshCw } from "lucide-react";
import type { MetaAdAccount } from "@/types/meta";

export default function SettingsPage() {
  const [accounts, setAccounts] = useState<MetaAdAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<
    "checking" | "connected" | "error"
  >("checking");

  useEffect(() => {
    async function checkConnection() {
      try {
        const res = await fetch("/api/meta/accounts");
        const data = await res.json();
        if (data.error) {
          setConnectionStatus("error");
          setError(data.error);
        } else {
          setConnectionStatus("connected");
          setAccounts(data.data || []);
        }
      } catch {
        setConnectionStatus("error");
        setError("Unable to reach Meta API");
      } finally {
        setLoading(false);
      }
    }

    checkConnection();
  }, []);

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">
          Manage your Meta Ads API connection
        </p>
      </div>

      {/* Connection Status */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Connection Status
        </h2>

        <div className="flex items-center gap-3">
          {connectionStatus === "checking" && (
            <>
              <RefreshCw className="w-5 h-5 text-gray-400 animate-spin" />
              <span className="text-gray-600">Checking connection...</span>
            </>
          )}
          {connectionStatus === "connected" && (
            <>
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-green-700 font-medium">
                Connected to Meta Ads API
              </span>
            </>
          )}
          {connectionStatus === "error" && (
            <>
              <AlertCircle className="w-5 h-5 text-red-500" />
              <div>
                <span className="text-red-700 font-medium">
                  Connection Failed
                </span>
                {error && (
                  <p className="text-sm text-red-600 mt-1">{error}</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Ad Accounts */}
      {accounts.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Ad Accounts ({accounts.length})
          </h2>
          <div className="space-y-3">
            {accounts.map((account) => (
              <div
                key={account.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {account.name || "Unnamed Account"}
                    </h3>
                    <p className="text-sm text-gray-500">
                      ID: {account.account_id}
                    </p>
                    {account.business_name && (
                      <p className="text-sm text-gray-500">
                        Business: {account.business_name}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        account.account_status === 1
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {account.account_status === 1 ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
                <div className="mt-2 flex gap-4 text-sm text-gray-600">
                  <span>Currency: {account.currency}</span>
                  <span>Timezone: {account.timezone_name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Configuration Info */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Configuration</h2>
        <p className="text-sm text-gray-600">
          Your Meta Ads API credentials are stored in the{" "}
          <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">
            .env.local
          </code>{" "}
          file. Update the following environment variables to change your
          connection:
        </p>
        <div className="bg-gray-50 rounded-lg p-4 space-y-2 font-mono text-sm">
          <div>
            <span className="text-gray-500">META_ACCESS_TOKEN=</span>
            <span className="text-gray-700">your_token</span>
          </div>
          <div>
            <span className="text-gray-500">META_AD_ACCOUNT_ID=</span>
            <span className="text-gray-700">act_your_account_id</span>
          </div>
          <div>
            <span className="text-gray-500">META_APP_ID=</span>
            <span className="text-gray-700">your_app_id</span>
          </div>
          <div>
            <span className="text-gray-500">META_APP_SECRET=</span>
            <span className="text-gray-700">your_app_secret</span>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          After changing environment variables, restart the development server.
        </p>
      </div>
    </div>
  );
}
