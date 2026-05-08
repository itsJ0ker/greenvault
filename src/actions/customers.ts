"use server";

import { CustomerService } from "@/services/CustomerService";
import { Customer } from "@/types";
import { revalidatePath } from "next/cache";

export async function getCustomers() {
  try {
    return await CustomerService.getAll();
  } catch (error) {
    console.error("Failed to fetch customers:", error);
    return [];
  }
}

export async function createCustomer(data: Omit<Customer, 'customer_id' | 'created_at'>) {
  try {
    await CustomerService.addCustomer(data);
    revalidatePath("/dashboard/customers");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function updateCustomer(id: string, data: Partial<Customer>) {
  try {
    await CustomerService.updateCustomer(id, data);
    revalidatePath("/dashboard/customers");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteCustomer(id: string) {
  try {
    await CustomerService.deleteCustomer(id);
    revalidatePath("/dashboard/customers");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}
