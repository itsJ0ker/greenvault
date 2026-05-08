"use server";

import { InventoryService } from "@/services/InventoryService";
import { Product } from "@/types";
import { revalidatePath } from "next/cache";

export async function getProducts() {
  try {
    return await InventoryService.getAll();
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}

export async function createProduct(data: Omit<Product, 'id' | 'created_at' | 'updated_at'>) {
  try {
    await InventoryService.addProduct(data);
    revalidatePath("/dashboard/inventory");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function updateProduct(id: string, data: Partial<Product>) {
  try {
    await InventoryService.updateProduct(id, data);
    revalidatePath("/dashboard/inventory");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteProduct(id: string) {
  try {
    await InventoryService.deleteProduct(id);
    revalidatePath("/dashboard/inventory");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}
