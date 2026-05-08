"use server";

import { ExpenseService } from "@/services/ExpenseService";
import { Expense } from "@/types";
import { revalidatePath } from "next/cache";

export async function getExpenses() {
  try {
    return await ExpenseService.getAll();
  } catch (error) {
    console.error("Failed to fetch expenses:", error);
    return [];
  }
}

export async function createExpense(data: Omit<Expense, 'expense_id' | 'created_at'>) {
  try {
    await ExpenseService.addExpense(data);
    revalidatePath("/dashboard/expenses");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function updateExpense(id: string, data: Partial<Expense>) {
  try {
    await ExpenseService.updateExpense(id, data);
    revalidatePath("/dashboard/expenses");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteExpense(id: string) {
  try {
    await ExpenseService.deleteExpense(id);
    revalidatePath("/dashboard/expenses");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}
