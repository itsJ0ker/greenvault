"use client";

import { useState } from "react";
import { Product } from "@/types";
import { ProductTable } from "@/features/inventory/components/ProductTable";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Plus } from "lucide-react";
import { deleteProduct } from "@/actions/inventory";
import { toast } from "sonner";

interface InventoryClientProps {
  initialProducts: Product[];
}

import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { ProductForm } from "@/features/inventory/components/ProductForm";
import { createProduct, updateProduct } from "@/actions/inventory";

export function InventoryClient({ initialProducts }: InventoryClientProps) {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(initialProducts);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const filteredProducts = products.filter((p) =>
    p.strain_name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = async (data: any) => {
    setIsLoading(true);
    const result = await createProduct(data);
    setIsLoading(false);
    if (result.success) {
      toast.success("Product added successfully");
      setIsAddOpen(false);
      // Re-fetching or updating state manually if needed, 
      // but revalidatePath should handle it if this was a server component.
      // For immediate UI update:
      window.location.reload(); 
    } else {
      toast.error(result.error || "Failed to add product");
    }
  };

  const handleEditSubmit = async (data: any) => {
    if (!editingProduct) return;
    setIsLoading(true);
    const result = await updateProduct(editingProduct.id, data);
    setIsLoading(false);
    if (result.success) {
      toast.success("Product updated successfully");
      setEditingProduct(null);
      window.location.reload();
    } else {
      toast.error(result.error || "Failed to update product");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      const result = await deleteProduct(id);
      if (result.success) {
        setProducts(products.filter((p) => p.id !== id));
        toast.success("Product deleted successfully");
      } else {
        toast.error("Failed to delete product");
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by strain, SKU, or batch..."
            className="pl-10 glass border-white/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger 
            render={
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold emerald-glow">
                <Plus className="w-4 h-4 mr-2" /> NEW PRODUCT
              </Button>
            }
          />
          <DialogContent className="glass border-white/10 sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle className="font-orbitron text-primary">Add New Product</DialogTitle>
            </DialogHeader>
            <ProductForm onSubmit={handleAdd} isLoading={isLoading} />
          </DialogContent>
        </Dialog>

        <Button variant="outline" className="glass border-white/10">
          <Filter className="w-4 h-4 mr-2" /> FILTER
        </Button>
      </div>

      <ProductTable 
        products={filteredProducts} 
        onEdit={(p) => setEditingProduct(p)} 
        onDelete={handleDelete} 
      />

      <Dialog open={!!editingProduct} onOpenChange={() => setEditingProduct(null)}>
        <DialogContent className="glass border-white/10 sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="font-orbitron text-primary">Edit Product: {editingProduct?.strain_name}</DialogTitle>
          </DialogHeader>
          {editingProduct && (
            <ProductForm 
              initialData={editingProduct} 
              onSubmit={handleEditSubmit} 
              isLoading={isLoading} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

