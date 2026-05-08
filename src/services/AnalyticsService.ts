import { SalesService } from "./SalesService";
import { InventoryService } from "./InventoryService";
import { startOfDay, endOfDay, subDays, format } from "date-fns";

export const AnalyticsService = {
  async getDashboardStats() {
    const sales = await SalesService.getAll();
    const products = await InventoryService.getAll();

    const today = new Date();
    const todaySales = sales.filter(s => {
      const saleDate = new Date(s.created_at);
      return saleDate >= startOfDay(today) && saleDate <= endOfDay(today);
    });

    const revenueToday = todaySales.reduce((acc, s) => acc + Number(s.total), 0);
    const totalInventoryValue = products.reduce((acc, p) => acc + (Number(p.stock_quantity) * Number(p.purchase_cost)), 0);
    
    // Low stock count
    const lowStockCount = products.filter(p => Number(p.stock_quantity) <= Number(p.min_stock)).length;

    // Last 7 days revenue for chart
    const last7Days = Array.from({ length: 7 }).map((_, i) => {
      const date = subDays(today, i);
      const daySales = sales.filter(s => {
        const saleDate = new Date(s.created_at);
        return format(saleDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
      });
      return {
        name: format(date, 'EEE'),
        revenue: daySales.reduce((acc, s) => acc + Number(s.total), 0)
      };
    }).reverse();

    return {
      revenueToday,
      totalInventoryValue,
      lowStockCount,
      totalSalesCount: sales.length,
      revenueTrend: last7Days
    };
  }
};
