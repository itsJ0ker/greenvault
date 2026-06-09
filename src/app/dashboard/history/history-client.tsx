"use client";

import { useState } from "react";
import { Sale, Customer } from "@/types";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Eye, Download, Filter, Calendar, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";
import { toast } from "sonner";
import { deleteSale } from "@/actions/sales";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface HistoryClientProps {
  initialSales: Sale[];
  customers: Customer[];
}

export function HistoryClient({ initialSales, customers }: HistoryClientProps) {
  const [sales, setSales] = useState(initialSales);
  const [search, setSearch] = useState("");
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this sale? This will refund the inventory stock.")) {
      const result = await deleteSale(id);
      if (result.success) {
        setSales(sales.filter(s => s.sale_id !== id));
        toast.success("Sale deleted successfully");
      } else {
        toast.error(result.error || "Failed to delete sale");
      }
    }
  };

  const filteredSales = sales.filter(s => 
    s.invoice_number.toLowerCase().includes(search.toLowerCase()) ||
    s.customer_id.toLowerCase().includes(search.toLowerCase())
  );

  const getCustomerName = (id: string) => {
    if (id === "GUEST") return "Guest Customer";
    return customers.find(c => c.customer_id === id)?.full_name || "Unknown";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search invoice or customer ID..."
            className="pl-10 glass border-white/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="glass border-white/10">
            <Calendar className="w-4 h-4 mr-2" /> THIS MONTH
          </Button>
          <Button variant="outline" className="glass border-white/10">
            <Filter className="w-4 h-4 mr-2" /> FILTER
          </Button>
        </div>
      </div>

      <div className="glass rounded-xl overflow-hidden border-white/5">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Invoice</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Date</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Customer</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Payment</TableHead>
              <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Amount</TableHead>
              <TableHead className="text-right text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSales.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground italic">
                  No sales history found.
                </TableCell>
              </TableRow>
            ) : (
              filteredSales.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).map((sale) => (
                <TableRow key={sale.sale_id} className="hover:bg-white/5 border-white/5 transition-colors">
                  <TableCell className="font-mono font-bold text-primary">{sale.invoice_number}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {format(new Date(sale.created_at), "MMM dd, yyyy HH:mm")}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{getCustomerName(sale.customer_id)}</span>
                      <span className="text-[10px] text-muted-foreground uppercase">{sale.customer_id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-white/5 border-white/10 text-[10px] uppercase">
                      {sale.payment_type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono font-bold text-primary">₹{Number(sale.total).toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="w-8 h-8 text-muted-foreground hover:text-primary"
                        onClick={() => setSelectedSale(sale)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="w-8 h-8 text-muted-foreground hover:text-primary">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="w-8 h-8 text-muted-foreground hover:text-destructive transition-colors"
                        onClick={() => handleDelete(sale.sale_id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selectedSale} onOpenChange={() => setSelectedSale(null)}>
        <DialogContent className="glass border-white/10 sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="font-orbitron text-primary">Invoice Details: {selectedSale?.invoice_number}</DialogTitle>
          </DialogHeader>
          {selectedSale && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-muted-foreground uppercase tracking-widest mb-1">Date</p>
                  <p className="font-mono">{format(new Date(selectedSale.created_at), "dd MMM yyyy HH:mm")}</p>
                </div>
                <div>
                  <p className="text-muted-foreground uppercase tracking-widest mb-1">Customer</p>
                  <p className="font-bold">{getCustomerName(selectedSale.customer_id)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground uppercase tracking-widest mb-1">Payment Method</p>
                  <p className="font-bold uppercase text-primary">{selectedSale.payment_type}</p>
                </div>
                <div>
                  <p className="text-muted-foreground uppercase tracking-widest mb-1">Cashier</p>
                  <p className="font-bold">{selectedSale.cashier_id}</p>
                </div>
              </div>

              <div className="border-y border-white/5 py-4 space-y-2">
                {selectedSale.items_json.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-xs">
                    <span>{item.name} x{item.quantity}</span>
                    <span className="font-mono">₹{item.total.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-mono">₹{Number(selectedSale.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-mono">₹{Number(selectedSale.tax).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/5">
                  <span className="font-orbitron tracking-tighter">TOTAL</span>
                  <span className="font-mono text-primary emerald-glow">₹{Number(selectedSale.total).toFixed(2)}</span>
                </div>
              </div>

              {selectedSale.notes && (
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 italic text-xs text-muted-foreground">
                   <span className="font-bold not-italic text-foreground">Note: </span>
                   {selectedSale.notes}
                </div>
              )}
              
              <div className="pt-4 flex gap-3">
                <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
                  PRINT RECEIPT
                </Button>
                <Button variant="outline" className="flex-1 glass border-white/10" onClick={() => setSelectedSale(null)}>
                  CLOSE
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
