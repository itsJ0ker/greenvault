import { getSuppliers } from "@/actions/suppliers";
import { SuppliersClient } from "./suppliers-client";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function SuppliersPage() {
  const suppliers = await getSuppliers();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-foreground">
            Supplier <span className="text-primary">Network</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            Manage your vendors and supply chain partners.
          </p>
        </div>
      </div>

      <SuppliersClient initialSuppliers={suppliers} />
    </div>
  );
}
