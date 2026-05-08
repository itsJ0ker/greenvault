import { getExpenses } from "@/actions/expenses";
import { ExpensesClient } from "./expenses-client";

export default async function ExpensesPage() {
  const expenses = await getExpenses();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-foreground">
            Expense <span className="text-primary">Tracker</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            Monitor your business overhead and operational costs.
          </p>
        </div>
      </div>

      <ExpensesClient initialExpenses={expenses} />
    </div>
  );
}
