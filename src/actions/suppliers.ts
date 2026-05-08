"use server";

import { SupplierService } from "@/services/SupplierService";
import { Supplier } from "@/types";
import { revalidatePath } from "next/cache";

export async function getSuppliers() {
  try {
    return await SupplierService.getAll();
  } catch (error) {
    console.error("Failed to fetch suppliers:", error);
    return [];
  }
}

export async function createSupplier(data: Omit<Supplier, 'supplier_id'>) {
  try {
    await SupplierService.addSupplier(data);
    revalidatePath("/dashboard/suppliers");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function updateSupplier(id: string, data: Partial<Supplier>) {
  try {
    await SupplierService.updateSupplier(id, data);
    revalidatePath("/dashboard/suppliers");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function deleteSupplier(id: string) {
  try {
    await SupplierService.deleteSupplier(id);
    revalidatePath("/dashboard/suppliers");
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}
