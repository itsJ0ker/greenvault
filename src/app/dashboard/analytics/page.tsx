import { AnalyticsService } from "@/services/AnalyticsService";
import { AnalyticsClient } from "./analytics-client";

export default async function AnalyticsPage() {
  const stats = await AnalyticsService.getDashboardStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-orbitron font-bold text-foreground">
          Advanced <span className="text-primary">Analytics</span>
        </h1>
        <p className="text-muted-foreground text-sm">
          Deep dive into your business performance and trends.
        </p>
      </div>

      <AnalyticsClient initialStats={stats} />
    </div>
  );
}
