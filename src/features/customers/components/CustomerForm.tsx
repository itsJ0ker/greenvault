"use client";

import { useForm } from "react-hook-form";
import { Customer } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface CustomerFormProps {
  initialData?: Customer;
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

export function CustomerForm({ initialData, onSubmit, isLoading }: CustomerFormProps) {
  const { register, handleSubmit } = useForm({
    defaultValues: initialData || {
      full_name: "",
      email: "",
      phone: "",
      loyalty_points: 0,
      total_spent: 0,
      total_orders: 0,
      tags: "Regular",
      notes: ""
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2 col-span-2">
          <Label>Full Name</Label>
          <Input {...register("full_name")} required className="glass" />
        </div>
        <div className="space-y-2">
          <Label>Email</Label>
          <Input type="email" {...register("email")} className="glass" />
        </div>
        <div className="space-y-2">
          <Label>Phone</Label>
          <Input {...register("phone")} required className="glass" />
        </div>
        <div className="space-y-2">
          <Label>Loyalty Points</Label>
          <Input type="number" {...register("loyalty_points")} className="glass" />
        </div>
        <div className="space-y-2">
          <Label>Total Spent (₹)</Label>
          <Input type="number" step="0.01" {...register("total_spent")} className="glass" />
        </div>
        <div className="space-y-2 col-span-2">
          <Label>Tags (comma separated)</Label>
          <Input {...register("tags")} placeholder="Regular, VIP, etc." className="glass" />
        </div>
        <div className="space-y-2 col-span-2">
          <Label>Notes</Label>
          <Input {...register("notes")} className="glass" />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90 text-primary-foreground emerald-glow">
          {isLoading ? "Saving..." : initialData ? "Update Customer" : "Register Customer"}
        </Button>
      </div>
    </form>
  );
}
