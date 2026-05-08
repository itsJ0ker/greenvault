import { sheetsService } from './SheetsService';
import { Product, InventoryLog } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const SHEET_NAME = 'INVENTORY';
const LOG_SHEET_NAME = 'INVENTORY_LOGS';

export const InventoryService = {
  async getAll(): Promise<Product[]> {
    return await sheetsService.getRows<Product>(SHEET_NAME);
  },

  async getById(id: string): Promise<Product | undefined> {
    const products = await this.getAll();
    return products.find((p) => p.id === id);
  },

  async addProduct(product: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<void> {
    const newProduct = {
      ...product,
      id: uuidv4(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    await sheetsService.addRow(SHEET_NAME, newProduct);
  },

  async updateProduct(id: string, data: Partial<Product>): Promise<void> {
    const updatedData = {
      ...data,
      updated_at: new Date().toISOString(),
    };
    await sheetsService.updateRow(SHEET_NAME, 'id', id, updatedData);
  },

  async deleteProduct(id: string): Promise<void> {
    await sheetsService.deleteRow(SHEET_NAME, 'id', id);
  },

  async updateStock(productId: string, quantityChange: number, reason: string, userId: string): Promise<void> {
    console.log(`Updating stock for product ${productId}, change: ${quantityChange}`);
    const product = await this.getById(productId);
    if (!product) {
      console.error(`Product ${productId} not found during stock update!`);
      throw new Error('Product not found');
    }

    const quantityBefore = Number(product.stock_quantity);
    const quantityAfter = quantityBefore + quantityChange;
    
    console.log(`Product found: ${product.strain_name}. Quantity: ${quantityBefore} -> ${quantityAfter}`);

    await this.updateProduct(productId, { stock_quantity: quantityAfter });
    console.log(`Stock updated successfully in SHEET`);

    // Log the movement
    const log: Omit<InventoryLog, 'log_id'> = {
      product_id: productId,
      action: quantityChange > 0 ? 'Restock' : 'Sale',
      quantity_before: quantityBefore,
      quantity_after: quantityAfter,
      user_id: userId,
      reason: reason,
      timestamp: new Date().toISOString(),
    };

    await sheetsService.addRow(LOG_SHEET_NAME, {
      ...log,
      log_id: uuidv4(),
    });
    console.log(`Inventory log added`);
  },
};
