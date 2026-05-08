import { sheetsService } from './SheetsService';
import { Customer } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const SHEET_NAME = 'CUSTOMERS';

export const CustomerService = {
  async getAll(): Promise<Customer[]> {
    return await sheetsService.getRows<Customer>(SHEET_NAME);
  },

  async getById(id: string): Promise<Customer | undefined> {
    const customers = await this.getAll();
    return customers.find(c => c.customer_id === id);
  },

  async addCustomer(customer: Omit<Customer, 'customer_id' | 'created_at'>): Promise<void> {
    const newCustomer = {
      ...customer,
      customer_id: uuidv4(),
      created_at: new Date().toISOString(),
    };
    await sheetsService.addRow(SHEET_NAME, newCustomer);
  },

  async updateCustomer(id: string, data: Partial<Customer>): Promise<void> {
    await sheetsService.updateRow(SHEET_NAME, 'customer_id', id, data);
  },

  async deleteCustomer(id: string): Promise<void> {
    await sheetsService.deleteRow(SHEET_NAME, 'customer_id', id);
  },

  async updateLoyalty(id: string, points: number, spent: number): Promise<void> {
    const customer = await this.getById(id);
    if (!customer) return;

    await this.updateCustomer(id, {
      loyalty_points: Number(customer.loyalty_points) + points,
      total_spent: Number(customer.total_spent) + spent,
      total_orders: Number(customer.total_orders) + 1,
      last_purchase: new Date().toISOString(),
    });
  }
};
