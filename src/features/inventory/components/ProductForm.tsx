"use client";

import { useForm } from "react-hook-form";
import { Product, InventoryCategory } from "@/types";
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
import { ScrollArea } from "@/components/ui/scroll-area";

interface ProductFormProps {
  initialData?: Product;
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

const categories: InventoryCategory[] = [
  'Flower', 'Vape', 'Concentrates', 'Edibles', 'Oil', 'Hash', 'Pre-roll', 'Accessories'
];

export function ProductForm({ initialData, onSubmit, isLoading }: ProductFormProps) {
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: initialData || {
      strain_name: "",
      sku: "",
      barcode: "",
      category: "Flower",
      thc_percent: 0,
      cbd_percent: 0,
      supplier: "",
      batch_number: "",
      purchase_cost: 0,
      selling_price: 0,
      stock_quantity: 0,
      unit: "g",
      min_stock: 10,
      location: "",
      expiry_date: "",
      notes: ""
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <ScrollArea className="h-[70vh] pr-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Strain / Product Name</Label>
            <Input {...register("strain_name")} required className="glass" />
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            <Select 
              onValueChange={(val) => setValue("category", val as InventoryCategory)}
              defaultValue={watch("category")}
            >
              <SelectTrigger className="glass">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="glass">
                {categories.map(c => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>SKU</Label>
            <Input {...register("sku")} required className="glass font-mono" />
          </div>
          <div className="space-y-2">
            <Label>Barcode / UPC</Label>
            <Input {...register("barcode")} className="glass font-mono" />
          </div>
          <div className="space-y-2">
            <Label>THC %</Label>
            <Input type="number" step="0.1" {...register("thc_percent")} className="glass" />
          </div>
          <div className="space-y-2">
            <Label>CBD %</Label>
            <Input type="number" step="0.1" {...register("cbd_percent")} className="glass" />
          </div>
          <div className="space-y-2">
            <Label>Purchase Cost (₹)</Label>
            <Input type="number" step="0.01" {...register("purchase_cost")} className="glass" />
          </div>
          <div className="space-y-2">
            <Label>Selling Price (₹)</Label>
            <Input type="number" step="0.01" {...register("selling_price")} className="glass" />
          </div>
          <div className="space-y-2">
            <Label>Initial Stock</Label>
            <Input type="number" {...register("stock_quantity")} className="glass" />
          </div>
          <div className="space-y-2">
            <Label>Unit</Label>
            <Select 
              onValueChange={(val) => setValue("unit", val as any)}
              defaultValue={watch("unit")}
            >
              <SelectTrigger className="glass">
                <SelectValue placeholder="Unit" />
              </SelectTrigger>
              <SelectContent className="glass">
                <SelectItem value="g">Grams (g)</SelectItem>
                <SelectItem value="unit">Units (ea)</SelectItem>
                <SelectItem value="oz">Ounces (oz)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Minimum Stock Alert</Label>
            <Input type="number" {...register("min_stock")} className="glass" />
          </div>
          <div className="space-y-2">
            <Label>Supplier</Label>
            <Input {...register("supplier")} className="glass" />
          </div>
          <div className="space-y-2">
            <Label>Batch Number</Label>
            <Input {...register("batch_number")} className="glass font-mono" />
          </div>
          <div className="space-y-2">
            <Label>Storage Location</Label>
            <Input {...register("location")} placeholder="e.g. Shelf A1" className="glass" />
          </div>
          <div className="space-y-2 col-span-2">
            <Label>Expiry Date</Label>
            <Input type="date" {...register("expiry_date")} className="glass" />
          </div>
          <div className="space-y-2 col-span-2">
            <Label>Notes</Label>
            <Input {...register("notes")} className="glass" />
          </div>
        </div>
      </ScrollArea>
      <div className="flex justify-end gap-3 pt-4">
        <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90 text-primary-foreground emerald-glow">
          {isLoading ? "Saving..." : initialData ? "Update Product" : "Add Product"}
        </Button>
      </div>
    </form>
  );
}
