"use client";

import { useState } from "react";
import { Expense } from "@/types";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { Search, Plus, Wallet, MoreVertical, Trash2, Calendar } from "lucide-react";
import { deleteExpense, createExpense } from "@/actions/expenses";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ExpenseForm } from "@/features/expenses/components/ExpenseForm";

interface ExpensesClientProps {
  initialExpenses: Expense[];
}

export function ExpensesClient({ initialExpenses }: ExpensesClientProps) {
  const [search, setSearch] = useState("");
  const [expenses, setExpenses] = useState(initialExpenses);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const filteredExpenses = expenses.filter((e) =>
    e.category.toLowerCase().includes(search.toLowerCase()) ||
    e.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = async (data: any) => {
    setIsLoading(true);
    const result = await createExpense(data);
    setIsLoading(false);
    if (result.success) {
      toast.success("Expense recorded successfully");
      setIsAddOpen(false);
      window.location.reload();
    } else {
      toast.error(result.error || "Failed to record expense");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this expense?")) {
      const result = await deleteExpense(id);
      if (result.success) {
        setExpenses(expenses.filter((e) => e.expense_id !== id));
        toast.success("Expense deleted successfully");
      } else {
        toast.error("Failed to delete expense");
      }
    }
  };

  const totalExpenses = filteredExpenses.reduce((acc, curr) => acc + Number(curr.amount), 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="glass p-4 rounded-xl border-white/5">
          <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Total Expenses</div>
          <div className="text-2xl font-bold font-mono text-foreground">₹{totalExpenses.toFixed(2)}</div>
        </div>
        <div className="glass p-4 rounded-xl border-white/5">
          <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Transaction Count</div>
          <div className="text-2xl font-bold font-mono text-primary">{filteredExpenses.length}</div>
        </div>
        <div className="glass p-4 rounded-xl border-white/5">
          <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Average Expense</div>
          <div className="text-2xl font-bold font-mono text-foreground">
            ₹{filteredExpenses.length > 0 ? (totalExpenses / filteredExpenses.length).toFixed(2) : "0.00"}
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search expenses..."
            className="pl-10 glass border-white/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger 
            render={
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold emerald-glow">
                <Plus className="w-4 h-4 mr-2" /> NEW EXPENSE
              </Button>
            }
          />
          <DialogContent className="glass border-white/10 sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="font-orbitron text-primary">Record New Expense</DialogTitle>
            </DialogHeader>
            <ExpenseForm onSubmit={handleAdd} isLoading={isLoading} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="glass rounded-xl overflow-hidden border-white/5">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Date</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Category</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Description</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Amount</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Payment Method</TableHead>
              <TableHead className="text-right text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredExpenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  No expenses found.
                </TableCell>
              </TableRow>
            ) : (
              filteredExpenses.map((expense) => (
                <TableRow key={expense.expense_id} className="hover:bg-white/5 border-white/5 transition-colors group">
                  <TableCell className="font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      {format(new Date(expense.created_at), "MMM dd, yyyy")}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-white/5 border-white/10 text-[10px]">
                      {expense.category}
                    </Badge>
                  </TableCell>
                  <TableCell>{expense.description}</TableCell>
                  <TableCell className="font-bold font-mono">₹{Number(expense.amount).toFixed(2)}</TableCell>
                  <TableCell>
                    <div className="text-xs text-muted-foreground uppercase">{expense.payment_method}</div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "text-muted-foreground hover:text-foreground")}>
                        <MoreVertical className="w-4 h-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="glass border-white/10">
                        <DropdownMenuItem onClick={() => handleDelete(expense.expense_id)} className="flex gap-2 text-destructive">
                          <Trash2 className="w-4 h-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
