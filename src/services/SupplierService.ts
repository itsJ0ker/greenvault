import { sheetsService } from './SheetsService';
import { Supplier } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const SHEET_NAME = 'SUPPLIERS';

export const SupplierService = {
  async getAll(): Promise<Supplier[]> {
    return await sheetsService.getRows<Supplier>(SHEET_NAME);
  },

  async getById(id: string): Promise<Supplier | undefined> {
    const suppliers = await this.getAll();
    return suppliers.find((s) => s.supplier_id === id);
  },

  async addSupplier(supplier: Omit<Supplier, 'supplier_id'>): Promise<void> {
    const newSupplier = {
      ...supplier,
      supplier_id: uuidv4(),
    };
    await sheetsService.addRow(SHEET_NAME, newSupplier);
  },

  async updateSupplier(id: string, data: Partial<Supplier>): Promise<void> {
    await sheetsService.updateRow(SHEET_NAME, 'supplier_id', id, data);
  },

  async deleteSupplier(id: string): Promise<void> {
    await sheetsService.deleteRow(SHEET_NAME, 'supplier_id', id);
  },
};
