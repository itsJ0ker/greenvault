"use client";

import { useState } from "react";
import { Supplier } from "@/types";
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { Search, Plus, Truck, MoreVertical, Edit2, Trash2 } from "lucide-react";
import { deleteSupplier, createSupplier, updateSupplier } from "@/actions/suppliers";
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
import { SupplierForm } from "@/features/suppliers/components/SupplierForm";

interface SuppliersClientProps {
  initialSuppliers: Supplier[];
}

export function SuppliersClient({ initialSuppliers }: SuppliersClientProps) {
  const [search, setSearch] = useState("");
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const filteredSuppliers = suppliers.filter((s) =>
    s.supplier_name.toLowerCase().includes(search.toLowerCase()) ||
    s.contact_person.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = async (data: any) => {
    setIsLoading(true);
    const result = await createSupplier(data);
    setIsLoading(false);
    if (result.success) {
      toast.success("Supplier added successfully");
      setIsAddOpen(false);
      window.location.reload();
    } else {
      toast.error(result.error || "Failed to add supplier");
    }
  };

  const handleEditSubmit = async (data: any) => {
    if (!editingSupplier) return;
    setIsLoading(true);
    const result = await updateSupplier(editingSupplier.supplier_id, data);
    setIsLoading(false);
    if (result.success) {
      toast.success("Supplier updated successfully");
      setEditingSupplier(null);
      window.location.reload();
    } else {
      toast.error(result.error || "Failed to update supplier");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this supplier?")) {
      const result = await deleteSupplier(id);
      if (result.success) {
        setSuppliers(suppliers.filter((s) => s.supplier_id !== id));
        toast.success("Supplier deleted successfully");
      } else {
        toast.error("Failed to delete supplier");
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search suppliers..."
            className="pl-10 glass border-white/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger 
            render={
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold emerald-glow">
                <Plus className="w-4 h-4 mr-2" /> ADD SUPPLIER
              </Button>
            }
          />
          <DialogContent className="glass border-white/10 sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="font-orbitron text-primary">Add New Supplier</DialogTitle>
            </DialogHeader>
            <SupplierForm onSubmit={handleAdd} isLoading={isLoading} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="glass rounded-xl overflow-hidden border-white/5">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Supplier Name</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Contact Person</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Phone</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Email</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Address</TableHead>
              <TableHead className="text-right text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSuppliers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  No suppliers found.
                </TableCell>
              </TableRow>
            ) : (
              filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.supplier_id} className="hover:bg-white/5 border-white/5 transition-colors group">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-primary" />
                      {supplier.supplier_name}
                    </div>
                  </TableCell>
                  <TableCell>{supplier.contact_person}</TableCell>
                  <TableCell className="font-mono">{supplier.phone}</TableCell>
                  <TableCell>{supplier.email}</TableCell>
                  <TableCell className="max-w-[200px] truncate">{supplier.address}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "text-muted-foreground hover:text-foreground")}>
                        <MoreVertical className="w-4 h-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="glass border-white/10">
                        <DropdownMenuItem onClick={() => setEditingSupplier(supplier)} className="flex gap-2">
                          <Edit2 className="w-4 h-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(supplier.supplier_id)} className="flex gap-2 text-destructive">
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

      <Dialog open={!!editingSupplier} onOpenChange={() => setEditingSupplier(null)}>
        <DialogContent className="glass border-white/10 sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="font-orbitron text-primary">Edit Supplier: {editingSupplier?.supplier_name}</DialogTitle>
          </DialogHeader>
          {editingSupplier && (
            <SupplierForm 
              initialData={editingSupplier} 
              onSubmit={handleEditSubmit} 
              isLoading={isLoading} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
