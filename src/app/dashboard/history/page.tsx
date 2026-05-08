import { getSales } from "@/actions/sales";
import { getCustomers } from "@/actions/customers";
import { HistoryClient } from "./history-client";

export default async function HistoryPage() {
  const sales = await getSales();
  const customers = await getCustomers();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-orbitron text-foreground tracking-tight uppercase">
          Sales History
        </h1>
        <p className="text-muted-foreground text-sm font-mono mt-1">
          Review all past transactions and invoices.
        </p>
      </div>

      <HistoryClient initialSales={sales} customers={customers} />
    </div>
  );
}
