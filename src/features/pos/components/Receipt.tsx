"use client";

import { Sale, SaleItem, Customer } from "@/types";
import { format } from "date-fns";

interface ReceiptProps {
  sale: Partial<Sale> & { items_json: SaleItem[] };
  customer?: Customer | null;
}

export function Receipt({ sale, customer }: ReceiptProps) {
  if (!sale.invoice_number) return null;

  return (
    <div className="print-only bg-white text-black p-4 w-[80mm] mx-auto font-mono text-[12px] leading-tight">
      <div className="text-center mb-4 border-b border-dashed border-black pb-2">
        <h1 className="text-xl font-bold uppercase">GreenVault</h1>
        <p className="text-[10px]">Premium Cannabis Dispensary</p>
        <p className="text-[10px]">123 Emerald St, Mumbai</p>
        <p className="text-[10px]">GST: 27AAAAA0000A1Z5</p>
      </div>

      <div className="mb-4">
        <div className="flex justify-between">
          <span>Date:</span>
          <span>{format(new Date(), "dd/MM/yyyy HH:mm")}</span>
        </div>
        <div className="flex justify-between">
          <span>Invoice:</span>
          <span>{sale.invoice_number}</span>
        </div>
        <div className="flex justify-between">
          <span>Cashier:</span>
          <span>{sale.cashier_id}</span>
        </div>
        {customer && (
          <div className="flex justify-between border-t border-black/10 mt-1 pt-1">
            <span>Customer:</span>
            <span className="uppercase">{customer.full_name}</span>
          </div>
        )}
      </div>

      <div className="border-b border-dashed border-black mb-2 pb-1">
        <div className="flex justify-between font-bold mb-1">
          <span className="w-1/2">Item</span>
          <span className="w-1/4 text-center">Qty</span>
          <span className="w-1/4 text-right">Total</span>
        </div>
        {sale.items_json.map((item, idx) => (
          <div key={idx} className="flex justify-between mb-1">
            <div className="w-1/2 overflow-hidden truncate pr-1">{item.name}</div>
            <div className="w-1/4 text-center">x{item.quantity}</div>
            <div className="w-1/4 text-right">₹{item.total.toFixed(2)}</div>
          </div>
        ))}
      </div>

      <div className="space-y-1">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>₹{Number(sale.subtotal).toFixed(2)}</span>
        </div>
        {Number(sale.discount) > 0 && (
          <div className="flex justify-between text-red-600">
            <span>Discount:</span>
            <span>-₹{Number(sale.discount).toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Tax:</span>
          <span>₹{Number(sale.tax).toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t border-black pt-1">
          <span>TOTAL:</span>
          <span>₹{Number(sale.total).toFixed(2)}</span>
        </div>
      </div>

      {sale.notes && (
        <div className="mt-4 p-2 border border-black/10 rounded italic text-[10px]">
          <span className="font-bold not-italic">Note:</span> {sale.notes}
        </div>
      )}

      <div className="mt-4 border-t border-dashed border-black pt-4 text-center">
        <p className="text-[10px] mb-2 uppercase">Payment Type: {sale.payment_type}</p>
        <div className="flex justify-center mb-4">
          {/* Mock Barcode */}
          <div className="h-8 w-full bg-black/10 flex items-center justify-center border border-black/20">
            <span className="text-[8px] tracking-[5px] uppercase">{sale.invoice_number}</span>
          </div>
        </div>
        <p className="font-bold">Thank You for Visiting!</p>
        <p className="text-[9px]">Follow us @greenvault_io</p>
      </div>
    </div>
  );
}
