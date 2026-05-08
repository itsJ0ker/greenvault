import { AnalyticsService } from "@/services/AnalyticsService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  TrendingUp, 
  Package, 
  AlertTriangle, 
  DollarSign,
  Users
} from "lucide-react";
import { DashboardCharts } from "@/features/analytics/components/DashboardCharts";

export default async function DashboardPage() {
  const stats = await AnalyticsService.getDashboardStats();

  const cards = [
    { 
      title: "Today Revenue", 
      value: `₹${stats.revenueToday.toLocaleString()}`, 
      icon: DollarSign,
      trend: "+12.5%",
      color: "text-primary"
    },
    { 
      title: "Inventory Value", 
      value: `₹${stats.totalInventoryValue.toLocaleString()}`, 
      icon: Package,
      trend: "Optimal",
      color: "text-primary"
    },
    { 
      title: "Low Stock Items", 
      value: stats.lowStockCount, 
      icon: AlertTriangle,
      trend: "Critical",
      color: stats.lowStockCount > 0 ? "text-destructive" : "text-primary"
    },
    { 
      title: "Total Transactions", 
      value: stats.totalSalesCount, 
      icon: TrendingUp,
      trend: "+4%",
      color: "text-primary"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Card key={card.title} className="glass border-white/5 hover:border-primary/20 transition-all group">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                {card.title}
              </CardTitle>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-orbitron">{card.value}</div>
              <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                <span className={card.color}>{card.trend}</span> vs previous period
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <DashboardCharts data={stats.revenueTrend} />
        </div>
        <div className="lg:col-span-4 glass rounded-xl p-6 border-white/5">
          <h3 className="text-sm font-bold font-orbitron text-primary tracking-widest mb-4 uppercase">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 gap-3">
            <button className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/5 hover:border-primary/50 transition-all group text-left">
              <div className="p-2 rounded-md bg-primary/10 text-primary group-hover:emerald-glow">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase">Restock Required</p>
                <p className="text-[10px] text-muted-foreground">{stats.lowStockCount} items below threshold</p>
              </div>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/5 hover:border-primary/50 transition-all group text-left">
              <div className="p-2 rounded-md bg-primary/10 text-primary group-hover:emerald-glow">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase">Loyalty Sync</p>
                <p className="text-[10px] text-muted-foreground">Pending points allocation</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
