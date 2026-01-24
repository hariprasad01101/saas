import { Building2, Users, CheckCircle, Clock } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { ActivityItem } from "@/components/dashboard/ActivityItem";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";

const tenantGrowthData = [
  { month: "Jan", tenants: 12 },
  { month: "Feb", tenants: 18 },
  { month: "Mar", tenants: 24 },
  { month: "Apr", tenants: 31 },
  { month: "May", tenants: 38 },
  { month: "Jun", tenants: 42 },
  { month: "Jul", tenants: 48 },
];

const tenantStatusData = [
  { name: "Active", value: 42, color: "hsl(142, 76%, 36%)" },
  { name: "Pending", value: 4, color: "hsl(38, 92%, 50%)" },
  { name: "Suspended", value: 2, color: "hsl(0, 84%, 60%)" },
];

const recentActivity = [
  { company: "Turner Construction", action: "Onboarded", time: "2 hours ago", status: "active" as const },
  { company: "Bechtel Corporation", action: "Onboarded", time: "1 day ago", status: "active" as const },
  { company: "Skanska AB", action: "Pending approval", time: "2 days ago", status: "pending" as const },
  { company: "Fluor Corporation", action: "Suspended", time: "3 days ago", status: "suspended" as const },
  { company: "AECOM", action: "Onboarded", time: "5 days ago", status: "active" as const },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      <AppHeader
        title="Platform Dashboard"
        subtitle="Overview of your SaaS platform health and metrics"
      />

      <div className="p-8">
        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Companies"
            value={48}
            change="+12% from last month"
            changeType="positive"
            icon={Building2}
            iconColor="bg-primary/10 text-primary"
          />
          <StatCard
            title="Active Tenants"
            value={42}
            change="87.5% activation rate"
            changeType="positive"
            icon={CheckCircle}
            iconColor="bg-success/10 text-success"
          />
          <StatCard
            title="Total Users"
            value="1,284"
            change="+8% from last month"
            changeType="positive"
            icon={Users}
            iconColor="bg-chart-5/10 text-chart-5"
          />
          <StatCard
            title="Pending Requests"
            value={4}
            change="Requires attention"
            changeType="neutral"
            icon={Clock}
            iconColor="bg-warning/10 text-warning"
          />
        </div>

        {/* Charts Row */}
        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          {/* Tenant Growth Chart */}
          <div className="col-span-2 rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">
                Tenant Growth
              </h3>
              <p className="text-sm text-muted-foreground">
                New companies onboarded over time
              </p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tenantGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 9%, 46%)", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 9%, 46%)", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(220, 13%, 91%)",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="tenants"
                    stroke="hsl(234, 89%, 63%)"
                    strokeWidth={2}
                    dot={{ fill: "hsl(234, 89%, 63%)", strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6, fill: "hsl(234, 89%, 63%)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tenant Status Chart */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">
                Tenant Status
              </h3>
              <p className="text-sm text-muted-foreground">
                Distribution by status
              </p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tenantStatusData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" horizontal={false} />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 9%, 46%)", fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(220, 9%, 46%)", fontSize: 12 }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(220, 13%, 91%)",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
                    }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {tenantStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-card-foreground">
              Recent Activity
            </h3>
            <p className="text-sm text-muted-foreground">
              Latest company updates and changes
            </p>
          </div>
          <div className="divide-y divide-border">
            {recentActivity.map((item, index) => (
              <ActivityItem key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
