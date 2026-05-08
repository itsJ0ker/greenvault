import { getProducts } from "@/actions/inventory";
import { InventoryClient } from "./inventory-client";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function InventoryPage() {
  const products = await getProducts();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-foreground">
            Inventory <span className="text-primary">Control</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage your cannabis stock, strains, and batch tracking.
          </p>
        </div>
      </div>

      <InventoryClient initialProducts={products} />
    </div>
  );
}
