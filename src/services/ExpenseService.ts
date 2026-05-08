import { sheetsService } from './SheetsService';
import { Expense } from '@/types';
import { v4 as uuidv4 } from 'uuid';

const SHEET_NAME = 'EXPENSES';

export const ExpenseService = {
  async getAll(): Promise<Expense[]> {
    return await sheetsService.getRows<Expense>(SHEET_NAME);
  },

  async addExpense(expense: Omit<Expense, 'expense_id' | 'created_at'>): Promise<void> {
    const newExpense = {
      ...expense,
      expense_id: uuidv4(),
      created_at: new Date().toISOString(),
    };
    await sheetsService.addRow(SHEET_NAME, newExpense);
  },

  async updateExpense(id: string, data: Partial<Expense>): Promise<void> {
    await sheetsService.updateRow(SHEET_NAME, 'expense_id', id, data);
  },

  async deleteExpense(id: string): Promise<void> {
    await sheetsService.deleteRow(SHEET_NAME, 'expense_id', id);
  },
};
