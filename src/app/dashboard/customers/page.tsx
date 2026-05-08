import { CustomerService } from "@/services/CustomerService";
import { CustomersClient } from "./customers-client";

export default async function CustomersPage() {
  const customers = await CustomerService.getAll().catch(() => []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-orbitron font-bold text-foreground">
          Customer <span className="text-primary">CRM</span>
        </h1>
        <p className="text-muted-foreground text-sm">
          Manage your loyalty program and customer purchase history.
        </p>
      </div>

      <CustomersClient initialCustomers={customers} />
    </div>
  );
}

