import { getProducts } from "@/actions/inventory";
import { CustomerService } from "@/services/CustomerService";
import { POSClient } from "./pos-client";

export default async function POSPage() {
  const products = await getProducts();
  const customers = await CustomerService.getAll().catch(() => []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-orbitron font-bold text-foreground uppercase tracking-tighter">
          Point of <span className="text-primary">Sale</span>
        </h1>
        <p className="text-muted-foreground text-sm">
          Terminal ID: GV-ALPHA-01 | Location: Main Dispensary
        </p>
      </div>

      <POSClient products={products} customers={customers} />
    </div>
  );
}
