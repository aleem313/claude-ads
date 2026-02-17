"use client";

import {
  DollarSign,
  Users,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Activity,
  UserPlus,
  Clock,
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
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ──── Mock Data ────

const revenueData = [
  { month: "Mar", revenue: 42400, customers: 1120 },
  { month: "Apr", revenue: 51800, customers: 1340 },
  { month: "May", revenue: 58200, customers: 1510 },
  { month: "Jun", revenue: 64700, customers: 1680 },
  { month: "Jul", revenue: 72300, customers: 1870 },
  { month: "Aug", revenue: 78900, customers: 2010 },
  { month: "Sep", revenue: 86400, customers: 2190 },
  { month: "Oct", revenue: 94100, customers: 2340 },
  { month: "Nov", revenue: 102800, customers: 2480 },
  { month: "Dec", revenue: 110500, customers: 2590 },
  { month: "Jan", revenue: 119200, customers: 2710 },
  { month: "Feb", revenue: 127840, customers: 2847 },
];

const dailySignups = [
  { day: "Mon", signups: 32 },
  { day: "Tue", signups: 45 },
  { day: "Wed", signups: 38 },
  { day: "Thu", signups: 52 },
  { day: "Fri", signups: 48 },
  { day: "Sat", signups: 24 },
  { day: "Sun", signups: 18 },
];

const planDistribution = [
  { name: "Enterprise", value: 38, color: "#7c3aed" },
  { name: "Pro", value: 44, color: "#3b82f6" },
  { name: "Starter", value: 18, color: "#06b6d4" },
];

const recentCustomers = [
  { name: "Acme Corp", plan: "Enterprise", mrr: 2400, status: "Active", joined: "Feb 16, 2026" },
  { name: "Globex Inc", plan: "Pro", mrr: 149, status: "Active", joined: "Feb 15, 2026" },
  { name: "Stark Industries", plan: "Enterprise", mrr: 4800, status: "Active", joined: "Feb 15, 2026" },
  { name: "Wayne Enterprises", plan: "Pro", mrr: 299, status: "Active", joined: "Feb 14, 2026" },
  { name: "Capsule Corp", plan: "Enterprise", mrr: 2400, status: "Active", joined: "Feb 14, 2026" },
  { name: "Initech LLC", plan: "Starter", mrr: 49, status: "Trial", joined: "Feb 13, 2026" },
  { name: "Umbrella Co", plan: "Pro", mrr: 149, status: "Active", joined: "Feb 13, 2026" },
  { name: "Soylent Corp", plan: "Starter", mrr: 49, status: "Trial", joined: "Feb 12, 2026" },
];

const topMetrics = [
  { label: "Avg. Session Duration", value: "14m 32s", change: +8.3 },
  { label: "API Calls (24h)", value: "2.4M", change: +15.7 },
  { label: "Uptime (30d)", value: "99.98%", change: +0.02 },
  { label: "Support Tickets", value: "23", change: -12.4 },
];

// ──── Component ────

export default function Dashboard() {
  return (
    <div className="space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            Welcome back, Alex. Here&apos;s your business overview.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 font-medium">Last updated: just now</span>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-emerald-700">All systems live</span>
          </div>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* MRR */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Monthly Recurring Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center">
              <DollarSign className="w-[18px] h-[18px] text-violet-600" />
            </div>
          </div>
          <div className="text-[32px] font-extrabold text-gray-900 tracking-tight leading-none">
            $127,840
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center gap-0.5 text-emerald-600">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span className="text-sm font-bold">+12.5%</span>
            </div>
            <span className="text-xs text-gray-400">vs last month</span>
          </div>
        </div>

        {/* Customers */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Customers</span>
            <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
              <Users className="w-[18px] h-[18px] text-blue-600" />
            </div>
          </div>
          <div className="text-[32px] font-extrabold text-gray-900 tracking-tight leading-none">
            2,847
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center gap-0.5 text-emerald-600">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span className="text-sm font-bold">+184</span>
            </div>
            <span className="text-xs text-gray-400">new this month</span>
          </div>
        </div>

        {/* ARR */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Annual Run Rate</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
              <TrendingUp className="w-[18px] h-[18px] text-emerald-600" />
            </div>
          </div>
          <div className="text-[32px] font-extrabold text-gray-900 tracking-tight leading-none">
            $1.53M
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center gap-0.5 text-emerald-600">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span className="text-sm font-bold">+18.2%</span>
            </div>
            <span className="text-xs text-gray-400">year over year</span>
          </div>
        </div>

        {/* Churn */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Churn Rate</span>
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center">
              <Activity className="w-[18px] h-[18px] text-amber-600" />
            </div>
          </div>
          <div className="text-[32px] font-extrabold text-gray-900 tracking-tight leading-none">
            1.2%
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center gap-0.5 text-emerald-600">
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span className="text-sm font-bold">-0.3%</span>
            </div>
            <span className="text-xs text-gray-400">improving</span>
          </div>
        </div>
      </div>

      {/* ── Secondary Metrics Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {topMetrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl border border-gray-200/80 px-4 py-3.5 shadow-sm">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{m.label}</p>
            <div className="flex items-end justify-between mt-1">
              <span className="text-lg font-bold text-gray-900">{m.value}</span>
              <span className={`text-xs font-bold ${m.change >= 0 ? "text-emerald-600" : "text-emerald-600"}`}>
                {m.change >= 0 ? "+" : ""}{m.change}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Revenue Chart - spans 2 cols */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-gray-900">Revenue Growth</h3>
              <p className="text-xs text-gray-400 mt-0.5">Monthly recurring revenue over the last 12 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                <span className="text-gray-500 font-medium">MRR</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} tick={{ fill: "#9ca3af" }} />
              <YAxis
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#9ca3af" }}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a2e",
                  border: "none",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
                labelStyle={{ color: "#9ca3af", fontSize: 11, marginBottom: 4 }}
                itemStyle={{ color: "#fff", fontSize: 13, fontWeight: 700 }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [`$${Number(value).toLocaleString()}`, "MRR"]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#7c3aed"
                strokeWidth={2.5}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Plan Distribution */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
          <div className="mb-4">
            <h3 className="text-base font-bold text-gray-900">Revenue by Plan</h3>
            <p className="text-xs text-gray-400 mt-0.5">Distribution across tiers</p>
          </div>
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={planDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {planDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a2e",
                    border: "none",
                    borderRadius: "10px",
                    padding: "8px 14px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                  }}
                  itemStyle={{ color: "#fff", fontSize: 12, fontWeight: 600 }}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  formatter={(value: any) => [`${value}%`, "Share"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-2">
            {planDistribution.map((plan) => (
              <div key={plan.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: plan.color }} />
                  <span className="text-sm font-medium text-gray-700">{plan.name}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">{plan.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Customer Growth & Signups ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Customer Growth */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-gray-900">Customer Growth</h3>
              <p className="text-xs text-gray-400 mt-0.5">Total active customers over 12 months</p>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 rounded-lg">
              <UserPlus className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-bold text-emerald-700">+154% YoY</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="customerGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} tick={{ fill: "#9ca3af" }} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} tick={{ fill: "#9ca3af" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a2e",
                  border: "none",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
                labelStyle={{ color: "#9ca3af", fontSize: 11 }}
                itemStyle={{ color: "#fff", fontSize: 13, fontWeight: 700 }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [Number(value).toLocaleString(), "Customers"]}
              />
              <Area
                type="monotone"
                dataKey="customers"
                stroke="#3b82f6"
                strokeWidth={2.5}
                fill="url(#customerGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Signups */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-gray-900">This Week&apos;s Signups</h3>
              <p className="text-xs text-gray-400 mt-0.5">Daily new user registrations</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-900">257</p>
              <p className="text-[11px] text-gray-400 font-medium">total this week</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dailySignups} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" fontSize={12} tickLine={false} axisLine={false} tick={{ fill: "#9ca3af" }} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} tick={{ fill: "#9ca3af" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a2e",
                  border: "none",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
                labelStyle={{ color: "#9ca3af", fontSize: 11 }}
                itemStyle={{ color: "#fff", fontSize: 13, fontWeight: 700 }}
                cursor={{ fill: "rgba(124, 58, 237, 0.04)" }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [value, "Signups"]}
              />
              <Bar dataKey="signups" fill="#7c3aed" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Net Revenue Retention + ARPU Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-violet-600 to-blue-600 rounded-2xl p-5 shadow-lg text-white">
          <div className="flex items-center gap-2 mb-3">
            <CreditCard className="w-5 h-5 text-white/70" />
            <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">Net Revenue Retention</span>
          </div>
          <div className="text-[36px] font-extrabold tracking-tight leading-none">118%</div>
          <p className="text-sm text-white/60 mt-2">Expansion revenue exceeds churn</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-600 to-cyan-600 rounded-2xl p-5 shadow-lg text-white">
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="w-5 h-5 text-white/70" />
            <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">Avg Revenue Per User</span>
          </div>
          <div className="text-[36px] font-extrabold tracking-tight leading-none">$44.89</div>
          <p className="text-sm text-white/60 mt-2">+$3.20 from last quarter</p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-5 shadow-lg text-white">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-white/70" />
            <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">LTV : CAC Ratio</span>
          </div>
          <div className="text-[36px] font-extrabold tracking-tight leading-none">5.2x</div>
          <p className="text-sm text-white/60 mt-2">Healthy unit economics</p>
        </div>
      </div>

      {/* ── Recent Customers Table ── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900">Recent Customers</h3>
            <p className="text-xs text-gray-400 mt-0.5">Latest signups and upgrades</p>
          </div>
          <button className="text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors">
            View all &rarr;
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/80">
                <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  Customer
                </th>
                <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  Plan
                </th>
                <th className="text-right px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  MRR
                </th>
                <th className="text-center px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  Joined
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentCustomers.map((customer, i) => (
                <tr key={i} className="hover:bg-gray-50/60 transition-colors">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-[11px] font-bold text-gray-500">
                        {customer.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide ${
                      customer.plan === "Enterprise"
                        ? "bg-violet-100 text-violet-700"
                        : customer.plan === "Pro"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      {customer.plan}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <span className="text-sm font-bold text-gray-900">
                      ${customer.mrr.toLocaleString()}
                    </span>
                    <span className="text-gray-400 text-xs">/mo</span>
                  </td>
                  <td className="px-6 py-3.5 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      customer.status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        customer.status === "Active" ? "bg-emerald-500" : "bg-amber-500"
                      }`} />
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right text-sm text-gray-500">
                    {customer.joined}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
