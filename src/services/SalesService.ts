import { sheetsService } from './SheetsService';
import { Sale, SaleItem } from '@/types';
import { InventoryService } from './InventoryService';
import { v4 as uuidv4 } from 'uuid';

const SHEET_NAME = 'SALES';

export const SalesService = {
  async getAll(): Promise<Sale[]> {
    const rows = await sheetsService.getRows<any>(SHEET_NAME);
    return rows.map(row => ({
      ...row,
      items_json: JSON.parse(row.items_json || '[]')
    }));
  },

  async createSale(sale: Omit<Sale, 'sale_id' | 'created_at'>): Promise<void> {
    const saleId = uuidv4();
    const newSale = {
      ...sale,
      sale_id: saleId,
      items_json: JSON.stringify(sale.items_json),
      created_at: new Date().toISOString(),
    };

    // 1. Record the sale
    await sheetsService.addRow(SHEET_NAME, newSale);

    // 2. Deduct stock for each item
    for (const item of sale.items_json) {
      await InventoryService.updateStock(
        item.product_id,
        -item.quantity,
        `Sale ${sale.invoice_number}`,
        sale.cashier_id
      );
    }
  },

  async getByInvoice(invoiceNumber: string): Promise<Sale | undefined> {
    const sales = await this.getAll();
    return sales.find(s => s.invoice_number === invoiceNumber);
  },

  async deleteSale(saleId: string): Promise<void> {
    const sales = await this.getAll();
    const sale = sales.find(s => s.sale_id === saleId);
    if (sale) {
      for (const item of sale.items_json) {
        try {
          await InventoryService.updateStock(
            item.product_id,
            item.quantity,
            `Refund for deleted sale ${sale.invoice_number}`,
            'ADMIN'
          );
        } catch(e) {
          console.error("Failed to refund stock for", item.product_id);
        }
      }
      await sheetsService.deleteRow(SHEET_NAME, 'sale_id', saleId);
    }
  }
};
