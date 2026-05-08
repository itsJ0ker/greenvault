"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Product } from "@/types";
import { Edit2, MoreVertical, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  return (
    <div className="glass rounded-xl overflow-hidden border-white/5">
      <Table>
        <TableHeader className="bg-white/5">
          <TableRow>
            <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Strain / Product</TableHead>
            <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Category</TableHead>
            <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Stock</TableHead>
            <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Price</TableHead>
            <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">THC %</TableHead>
            <TableHead className="text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Status</TableHead>
            <TableHead className="text-right text-muted-foreground uppercase text-[10px] tracking-widest font-bold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id} className="hover:bg-white/5 border-white/5 transition-colors group">
              <TableCell className="font-medium">
                <div>
                  <div className="text-foreground group-hover:text-primary transition-colors">{product.strain_name}</div>
                  <div className="text-[10px] text-muted-foreground font-mono">{product.sku}</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                  {product.category}
                </Badge>
              </TableCell>
              <TableCell>
                <div className={cn(
                  "font-mono font-bold",
                  Number(product.stock_quantity) <= Number(product.min_stock) ? "text-destructive" : "text-foreground"
                )}>
                  {product.stock_quantity} {product.unit}
                </div>
              </TableCell>
              <TableCell className="font-mono">₹{Number(product.selling_price).toFixed(2)}</TableCell>
              <TableCell className="font-mono">{product.thc_percent}%</TableCell>
              <TableCell>
                {Number(product.stock_quantity) > 0 ? (
                  <div className="flex items-center gap-1.5 text-xs text-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    IN STOCK
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-destructive">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
                    OUT OF STOCK
                  </div>
                )}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "text-muted-foreground hover:text-foreground")}>
                    <MoreVertical className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="glass border-white/10">
                    <DropdownMenuItem onClick={() => onEdit(product)} className="flex gap-2">
                      <Edit2 className="w-4 h-4" /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete(product.id)} className="flex gap-2 text-destructive">
                      <Trash2 className="w-4 h-4" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

// Helper function needed for CN
import { cn } from "@/lib/utils";
