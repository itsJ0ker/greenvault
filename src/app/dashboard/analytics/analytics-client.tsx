"use client";

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from "recharts";
import { TrendingUp, DollarSign, Package, AlertTriangle, ShoppingBag } from "lucide-react";

interface AnalyticsClientProps {
  initialStats: {
    revenueToday: number;
    totalInventoryValue: number;
    lowStockCount: number;
    totalSalesCount: number;
    revenueTrend: { name: string; revenue: number }[];
  };
}

export function AnalyticsClient({ initialStats }: AnalyticsClientProps) {
  return (
    <div className="space-y-6">
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Revenue Today" 
          value={`₹${initialStats.revenueToday.toLocaleString()}`} 
          icon={TrendingUp}
          color="text-primary"
        />
        <StatCard 
          title="Inventory Value" 
          value={`₹${initialStats.totalInventoryValue.toLocaleString()}`} 
          icon={Package}
          color="text-blue-400"
        />
        <StatCard 
          title="Total Transactions" 
          value={initialStats.totalSalesCount.toString()} 
          icon={ShoppingBag}
          color="text-purple-400"
        />
        <StatCard 
          title="Low Stock Items" 
          value={initialStats.lowStockCount.toString()} 
          icon={AlertTriangle}
          color="text-destructive"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Revenue Trend (Last 7 Days)">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={initialStats.revenueTrend}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="name" 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `₹${value}`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#10b981' }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="var(--primary)" 
                fillOpacity={1} 
                fill="url(#colorRev)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Performance Distribution">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={initialStats.revenueTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="name" 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#10b981' }}
              />
              <Bar 
                dataKey="revenue" 
                fill="var(--primary)" 
                radius={[4, 4, 0, 0]}
                barSize={30}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  return (
    <div className="glass p-6 rounded-2xl border-white/5 relative overflow-hidden group">
      <div className={`absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity`}>
        <Icon className="w-24 h-24" />
      </div>
      <div className="text-muted-foreground text-xs uppercase tracking-widest font-bold mb-2">{title}</div>
      <div className={`text-3xl font-orbitron font-bold ${color}`}>{value}</div>
    </div>
  );
}

function ChartCard({ title, children }: any) {
  return (
    <div className="glass p-6 rounded-2xl border-white/5">
      <h3 className="text-lg font-orbitron font-bold mb-6 text-foreground uppercase tracking-wider">{title}</h3>
      {children}
    </div>
  );
}
