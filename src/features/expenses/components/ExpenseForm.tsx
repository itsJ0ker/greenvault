"use client";

import { useForm } from "react-hook-form";
import { Expense } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

interface ExpenseFormProps {
  initialData?: Expense;
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

export function ExpenseForm({ initialData, onSubmit, isLoading }: ExpenseFormProps) {
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: initialData || {
      category: "Inventory",
      amount: 0,
      description: "",
      payment_method: "Cash",
      created_by: "ADMIN"
    }
  });

  const category = watch("category");
  const payment_method = watch("payment_method");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={category} onValueChange={(val) => setValue("category", val as string)}>
            <SelectTrigger className="glass">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass">
              <SelectItem value="Inventory">Inventory</SelectItem>
              <SelectItem value="Rent">Rent</SelectItem>
              <SelectItem value="Utilities">Utilities</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Salaries">Salaries</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Amount (₹)</Label>
          <Input type="number" step="0.01" {...register("amount")} required className="glass" />
        </div>
        <div className="space-y-2 col-span-2">
          <Label>Description</Label>
          <Input {...register("description")} required className="glass" />
        </div>
        <div className="space-y-2">
          <Label>Payment Method</Label>
          <Select value={payment_method} onValueChange={(val) => setValue("payment_method", val as string)}>
            <SelectTrigger className="glass">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass">
              <SelectItem value="Cash">Cash</SelectItem>
              <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
              <SelectItem value="Card">Card</SelectItem>
              <SelectItem value="Crypto">Crypto</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Spent By</Label>
          <Input {...register("created_by")} className="glass" />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90 text-primary-foreground emerald-glow">
          {isLoading ? "Saving..." : initialData ? "Update Expense" : "Add Expense"}
        </Button>
      </div>
    </form>
  );
}
