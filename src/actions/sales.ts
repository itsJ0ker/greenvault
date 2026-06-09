"use server";

import { SalesService } from "@/services/SalesService";
import { Sale } from "@/types";
import { revalidatePath } from "next/cache";

export async function createSale(data: Omit<Sale, 'sale_id' | 'created_at'>) {
  try {
    await SalesService.createSale(data);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/inventory");
    revalidatePath("/dashboard/pos");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function getSales() {
  try {
    return await SalesService.getAll();
  } catch (error) {
    console.error("Failed to fetch sales:", error);
    return [];
  }
}

export async function deleteSale(id: string) {
  try {
    await SalesService.deleteSale(id);
    revalidatePath("/dashboard/history");
    revalidatePath("/dashboard/inventory");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}
