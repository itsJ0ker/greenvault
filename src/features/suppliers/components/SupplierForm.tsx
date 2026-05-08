"use client";

import { useForm } from "react-hook-form";
import { Supplier } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface SupplierFormProps {
  initialData?: Supplier;
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

export function SupplierForm({ initialData, onSubmit, isLoading }: SupplierFormProps) {
  const { register, handleSubmit } = useForm({
    defaultValues: initialData || {
      supplier_name: "",
      contact_person: "",
      phone: "",
      email: "",
      address: "",
      notes: ""
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2 col-span-2">
          <Label>Supplier Name</Label>
          <Input {...register("supplier_name")} required className="glass" />
        </div>
        <div className="space-y-2">
          <Label>Contact Person</Label>
          <Input {...register("contact_person")} required className="glass" />
        </div>
        <div className="space-y-2">
          <Label>Phone</Label>
          <Input {...register("phone")} required className="glass" />
        </div>
        <div className="space-y-2 col-span-2">
          <Label>Email</Label>
          <Input type="email" {...register("email")} className="glass" />
        </div>
        <div className="space-y-2 col-span-2">
          <Label>Address</Label>
          <Input {...register("address")} className="glass" />
        </div>
        <div className="space-y-2 col-span-2">
          <Label>Notes</Label>
          <Textarea {...register("notes")} className="glass h-20" />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90 text-primary-foreground emerald-glow">
          {isLoading ? "Saving..." : initialData ? "Update Supplier" : "Add Supplier"}
        </Button>
      </div>
    </form>
  );
}
