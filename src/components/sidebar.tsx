"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  CreditCard,
  Settings,
  Zap,
  Bell,
  HelpCircle,
  ChevronDown,
  Globe,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/revenue", label: "Revenue", icon: CreditCard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/integrations", label: "Integrations", icon: Zap },
];

const bottomItems = [
  { href: "/notifications", label: "Notifications", icon: Bell, badge: 3 },
  { href: "/help", label: "Help & Support", icon: HelpCircle },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-[#0f0f1a] text-white min-h-screen flex flex-col">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/20">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-[15px] font-bold tracking-tight">Pulse</h1>
            <p className="text-[11px] text-gray-500 font-medium">SaaS Analytics</p>
          </div>
        </div>
      </div>

      {/* Workspace Selector */}
      <div className="px-4 py-3 border-b border-white/[0.06]">
        <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] transition-colors text-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-[10px] font-bold text-white">
              P
            </div>
            <span className="text-gray-200 font-medium text-[13px]">Production</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
        </button>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 px-3 py-4">
        <p className="px-3 text-[10px] font-semibold text-gray-500 uppercase tracking-widest mb-2">
          Main Menu
        </p>
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-[13px] font-medium ${
                    isActive
                      ? "bg-gradient-to-r from-violet-600/90 to-blue-600/90 text-white shadow-lg shadow-violet-500/10"
                      : "text-gray-400 hover:bg-white/[0.06] hover:text-gray-200"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Nav */}
      <div className="px-3 pb-4 border-t border-white/[0.06] pt-3">
        <ul className="space-y-0.5">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-gray-400 hover:bg-white/[0.06] hover:text-gray-200 transition-all text-[13px] font-medium"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-[18px] h-[18px]" />
                    {item.label}
                  </div>
                  {"badge" in item && item.badge && (
                    <span className="bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* User Profile */}
        <div className="mt-3 px-3 py-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-xs font-bold text-white">
              AK
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-gray-200 truncate">Alex Kim</p>
              <p className="text-[11px] text-gray-500 truncate">CEO &amp; Founder</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
