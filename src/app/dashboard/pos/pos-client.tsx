"use client";

import { useState, useEffect } from "react";
import { Product, SaleItem, Customer } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Search, 
  ShoppingCart, 
  User, 
  Trash2, 
  Plus, 
  Minus,
  CreditCard,
  Banknote,
  Bitcoin,
  QrCode
} from "lucide-react";
import { toast } from "sonner";
import { createSale } from "@/actions/sales";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Receipt } from "@/features/pos/components/Receipt";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface POSClientProps {
  products: Product[];
  customers: Customer[];
}

export function POSClient({ products, customers }: POSClientProps) {
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [paymentType, setPaymentType] = useState<'Cash' | 'Card' | 'Crypto' | 'Transfer' | 'Split' | 'UPI'>('Cash');
  const [taxRate, setTaxRate] = useState(15); // Default 15%
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastSale, setLastSale] = useState<any>(null);

  const filteredProducts = products.filter(p => 
    p.strain_name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase()) ||
    p.barcode === search
  );

  const addToCart = (product: Product) => {
    if (Number(product.stock_quantity) <= 0) {
      toast.error("Product out of stock");
      return;
    }

    setCart(prev => {
      const existing = prev.find(item => item.product_id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product_id === product.id 
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.unit_price }
            : item
        );
      }
      return [...prev, {
        product_id: product.id,
        sku: product.sku,
        name: product.strain_name,
        quantity: 1,
        unit_price: Number(product.selling_price),
        total: Number(product.selling_price)
      }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product_id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product_id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty, total: newQty * item.unit_price };
      }
      return item;
    }));
  };

  const updatePrice = (productId: string, newPrice: number) => {
    setCart(prev => prev.map(item => {
      if (item.product_id === productId) {
        return { ...item, unit_price: newPrice, total: newPrice * item.quantity };
      }
      return item;
    }));
  };

  const updateTotal = (productId: string, newTotal: number) => {
    setCart(prev => prev.map(item => {
      if (item.product_id === productId) {
        return { ...item, total: newTotal, unit_price: item.quantity > 0 ? newTotal / item.quantity : 0 };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((acc, item) => acc + item.total, 0);
  const tax = (subtotal - discount) * (taxRate / 100);
  const total = subtotal - discount + tax;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setIsProcessing(true);

    const saleData = {
      invoice_number: `INV-${Date.now().toString().slice(-6)}`,
      customer_id: selectedCustomer?.customer_id || "GUEST",
      cashier_id: "ADMIN",
      items_json: cart,
      subtotal,
      discount,
      tax,
      total,
      payment_type: paymentType,
      payment_status: 'Paid' as const,
      notes: notes,
    };

    const result = await createSale(saleData);
    setIsProcessing(false);
    
    if (result.success) {
      toast.success("Transaction Complete");
      setLastSale(saleData);
      // Wait for React to render the receipt before printing
      setTimeout(() => {
        window.print();
      }, 500);
      
      setCart([]);
      setSelectedCustomer(null);
      setDiscount(0);
      setNotes("");
    } else {
      toast.error("Checkout failed: " + result.error);
    }
  };

  return (
    <>
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-140px)]">
        {/* Product Selection (Left) */}
        <div className="col-span-8 flex flex-col gap-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Scan barcode or search strain..."
                className="pl-10 py-6 text-lg glass border-primary/20 focus:border-primary"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>
            <div className="w-64">
              <Select onValueChange={(val) => {
                if (val === "GUEST") {
                  setSelectedCustomer(null);
                } else {
                  const c = customers.find(cust => cust.customer_id === val);
                  setSelectedCustomer(c || null);
                }
              }}>
                <SelectTrigger className="h-full glass">
                  <SelectValue placeholder="Select Customer" />
                </SelectTrigger>
                <SelectContent className="glass">
                  <SelectItem value="GUEST">Guest Customer</SelectItem>
                  {customers.map(c => (
                    <SelectItem key={c.customer_id} value={c.customer_id}>{c.full_name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 overflow-y-auto pr-2 pb-4">
            {filteredProducts.map(product => (
              <Card 
                key={product.id} 
                className="glass border-white/5 hover:border-primary/50 transition-all cursor-pointer group"
                onClick={() => addToCart(product)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-[10px] uppercase font-bold bg-primary/5 text-primary border-primary/20">
                      {product.category}
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">{product.stock_quantity} {product.unit}</span>
                  </div>
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{product.strain_name}</h3>
                  <p className="text-sm text-primary font-mono font-bold mt-1">₹{Number(product.selling_price).toFixed(2)}</p>
                  <div className="mt-2 flex gap-1">
                    <span className="text-[10px] px-1 bg-white/5 rounded text-muted-foreground">THC: {product.thc_percent}%</span>
                    <span className="text-[10px] px-1 bg-white/5 rounded text-muted-foreground">CBD: {product.cbd_percent}%</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Cart & Checkout (Right) */}
        <div className="col-span-4 glass rounded-2xl border-white/5 flex flex-col overflow-hidden shadow-2xl">
          <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-primary" />
              <h2 className="font-orbitron font-bold text-sm tracking-widest">ORDER BASKET</h2>
            </div>
            <Badge className="bg-primary text-primary-foreground">{cart.length} ITEMS</Badge>
          </div>

          {/* Selected Customer Info */}
          {selectedCustomer && (
            <div className="px-4 py-2 bg-primary/10 border-b border-primary/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User className="w-3 h-3 text-primary" />
                <span className="text-[10px] font-bold text-primary uppercase">{selectedCustomer.full_name}</span>
              </div>
              <span className="text-[10px] text-primary/70">Points: {selectedCustomer.loyalty_points}</span>
            </div>
          )}

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-2 opacity-50">
                <ShoppingCart className="w-12 h-12" />
                <p className="text-xs uppercase tracking-tighter">Basket is empty</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.product_id} className="flex flex-col gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-sm leading-none">{item.name}</span>
                    <button onClick={() => removeFromCart(item.product_id)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex justify-between items-end gap-2 mt-1">
                    <div className="flex items-center gap-3 bg-black/40 rounded-lg px-2 py-1.5 border border-white/5 h-fit">
                      <button onClick={() => updateQuantity(item.product_id, -1)} className="hover:text-primary transition-colors"><Minus className="w-3 h-3" /></button>
                      <span className="font-mono text-sm w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product_id, 1)} className="hover:text-primary transition-colors"><Plus className="w-3 h-3" /></button>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Price ₹</span>
                        <Input
                          type="number"
                          className="h-6 w-20 p-1 text-right bg-white/5 border-white/10 text-xs font-mono text-primary"
                          value={item.unit_price === 0 ? '' : item.unit_price}
                          onChange={(e) => {
                            const val = e.target.value === '' ? 0 : Number(e.target.value);
                            updatePrice(item.product_id, val);
                          }}
                          step="0.01"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Total ₹</span>
                        <Input
                          type="number"
                          className="h-6 w-20 p-1 text-right bg-white/5 border-white/10 text-xs font-mono font-bold text-primary"
                          value={item.total === 0 ? '' : item.total}
                          onChange={(e) => {
                            const val = e.target.value === '' ? 0 : Number(e.target.value);
                            updateTotal(item.product_id, val);
                          }}
                          step="0.01"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary & Actions */}
          <div className="p-6 bg-black/60 border-t border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono">₹{subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-xs items-center">
                <span className="text-muted-foreground">Tax Rate (%)</span>
                <div className="flex items-center gap-2">
                  <Input 
                    type="number" 
                    value={taxRate} 
                    onChange={(e) => setTaxRate(Number(e.target.value))}
                    className="h-6 w-12 p-1 text-right bg-white/5 border-white/10 text-[10px]"
                  />
                  <span className="font-mono text-muted-foreground">₹{tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between text-xs items-center">
                <span className="text-muted-foreground">Discount</span>
                <Input 
                  type="number" 
                  value={discount} 
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  className="h-6 w-20 p-1 text-right bg-white/5 border-white/10 text-[10px]"
                  placeholder="₹ 0.00"
                />
              </div>

              <div className="flex justify-between text-2xl font-bold pt-3 border-t border-white/10">
                <span className="font-orbitron tracking-tighter">TOTAL</span>
                <span className="font-mono text-primary emerald-glow">₹{total.toFixed(2)}</span>
              </div>
              
              <div className="space-y-1.5 pt-2">
                <Label className="text-[10px] uppercase text-muted-foreground font-bold">Transaction Note</Label>
                <Textarea 
                  placeholder="Add customer note or specific details..." 
                  className="bg-white/5 border-white/10 text-xs min-h-[60px]"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <PaymentButton 
                active={paymentType === 'Cash'} 
                onClick={() => setPaymentType('Cash')}
                icon={Banknote}
                label="Cash"
              />
              <PaymentButton 
                active={paymentType === 'Card'} 
                onClick={() => setPaymentType('Card')}
                icon={CreditCard}
                label="Card"
              />
              <PaymentButton 
                active={paymentType === 'UPI'} 
                onClick={() => setPaymentType('UPI')}
                icon={QrCode}
                label="UPI"
              />
              <PaymentButton 
                active={paymentType === 'Crypto'} 
                onClick={() => setPaymentType('Crypto')}
                icon={Bitcoin}
                label="Crypto"
              />
            </div>

            <Button 
              className="w-full h-16 bg-primary hover:bg-primary/90 text-primary-foreground font-black text-xl font-orbitron emerald-glow"
              disabled={cart.length === 0 || isProcessing}
              onClick={handleCheckout}
            >
              {isProcessing ? "PROCESSING..." : "COMPLETE SALE"}
            </Button>
          </div>
        </div>
      </div>

      {lastSale && (
        <Receipt sale={lastSale} customer={selectedCustomer} />
      )}
    </>
  );
}

function PaymentButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <Button 
      variant="outline" 
      className={cn(
        "h-14 flex flex-col gap-1 transition-all",
        active ? "bg-primary/10 border-primary text-primary" : "glass border-white/5 text-muted-foreground"
      )}
      onClick={onClick}
    >
      <Icon className="w-5 h-5" />
      <span className="text-[10px] uppercase font-bold">{label}</span>
    </Button>
  );
}
