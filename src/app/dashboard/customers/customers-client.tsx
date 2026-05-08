"use client";

import { useState } from "react";
import { Customer } from "@/types";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { UserPlus, Mail, Phone, Search, MoreVertical, Edit2, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { CustomerForm } from "@/features/customers/components/CustomerForm";
import { createCustomer, updateCustomer, deleteCustomer } from "@/actions/customers";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CustomersClientProps {
  initialCustomers: Customer[];
}

export function CustomersClient({ initialCustomers }: CustomersClientProps) {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const filteredCustomers = customers.filter(c => 
    c.full_name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const handleAdd = async (data: any) => {
    setIsLoading(true);
    const result = await createCustomer(data);
    setIsLoading(false);
    if (result.success) {
      toast.success("Customer registered successfully");
      setIsAddOpen(false);
      window.location.reload();
    } else {
      toast.error(result.error || "Failed to register customer");
    }
  };

  const handleEditSubmit = async (data: any) => {
    if (!editingCustomer) return;
    setIsLoading(true);
    const result = await updateCustomer(editingCustomer.customer_id, data);
    setIsLoading(false);
    if (result.success) {
      toast.success("Customer updated successfully");
      setEditingCustomer(null);
      window.location.reload();
    } else {
      toast.error(result.error || "Failed to update customer");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this customer?")) {
      const result = await deleteCustomer(id);
      if (result.success) {
        setCustomers(customers.filter(c => c.customer_id !== id));
        toast.success("Customer deleted successfully");
      } else {
        toast.error("Failed to delete customer");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, or phone..."
            className="pl-10 glass border-white/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger 
            render={
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold emerald-glow">
                <UserPlus className="w-4 h-4 mr-2" /> REGISTER CUSTOMER
              </Button>
            }
          />
          <DialogContent className="glass border-white/10 sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="font-orbitron text-primary">Register New Customer</DialogTitle>
            </DialogHeader>
            <CustomerForm onSubmit={handleAdd} isLoading={isLoading} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="glass rounded-xl overflow-hidden border-white/5">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Customer</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Contact</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Loyalty Points</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Total Spent</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Tags</TableHead>
              <TableHead className="text-right text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground italic">
                  No customers found.
                </TableCell>
              </TableRow>
            ) : (
              filteredCustomers.map((customer) => (
                <TableRow key={customer.customer_id} className="hover:bg-white/5 border-white/5 transition-colors">
                  <TableCell className="font-medium">{customer.full_name}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                        <Phone className="w-3 h-3" /> {customer.phone}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                        <Mail className="w-3 h-3" /> {customer.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-primary/10 text-primary border-primary/20">
                      {customer.loyalty_points} PTS
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-primary font-bold">
                    ₹{Number(customer.total_spent).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    {customer.tags.split(',').map(tag => (
                      <Badge key={tag} variant="secondary" className="text-[9px] uppercase mr-1 bg-white/5">
                        {tag.trim()}
                      </Badge>
                    ))}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "text-muted-foreground hover:text-foreground")}>
                        <MoreVertical className="w-4 h-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="glass border-white/10">
                        <DropdownMenuItem onClick={() => setEditingCustomer(customer)} className="flex gap-2">
                          <Edit2 className="w-4 h-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(customer.customer_id)} className="flex gap-2 text-destructive">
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

      <Dialog open={!!editingCustomer} onOpenChange={() => setEditingCustomer(null)}>
        <DialogContent className="glass border-white/10 sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="font-orbitron text-primary">Edit Customer: {editingCustomer?.full_name}</DialogTitle>
          </DialogHeader>
          {editingCustomer && (
            <CustomerForm 
              initialData={editingCustomer} 
              onSubmit={handleEditSubmit} 
              isLoading={isLoading} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
