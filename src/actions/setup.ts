"use server";

import { sheetsService } from "@/services/SheetsService";
import { UserService } from "@/services/UserService";
import { InventoryService } from "@/services/InventoryService";
import { CustomerService } from "@/services/CustomerService";

export async function seedData() {
  try {
    // 0. Ensure all required sheets exist
    await sheetsService.ensureSheetExists('USERS', [
      'id', 'name', 'email', 'role', 'password_hash', 'last_login', 'created_at', 'status'
    ]);
    await sheetsService.ensureSheetExists('INVENTORY', [
      'id', 'sku', 'barcode', 'strain_name', 'category', 'thc_percent', 'cbd_percent', 
      'supplier', 'batch_number', 'purchase_cost', 'selling_price', 'stock_quantity', 
      'unit', 'min_stock', 'location', 'image_url', 'expiry_date', 'notes', 'created_at', 'updated_at'
    ]);
    await sheetsService.ensureSheetExists('INVENTORY_LOGS', [
      'log_id', 'product_id', 'action', 'quantity_before', 'quantity_after', 'user_id', 'reason', 'timestamp'
    ]);
    await sheetsService.ensureSheetExists('CUSTOMERS', [
      'customer_id', 'full_name', 'phone', 'email', 'total_orders', 'total_spent', 
      'loyalty_points', 'favorite_products', 'tags', 'last_purchase', 'notes', 'created_at'
    ]);
    await sheetsService.ensureSheetExists('SALES', [
      'sale_id', 'invoice_number', 'customer_id', 'cashier_id', 'items_json', 
      'subtotal', 'discount', 'tax', 'total', 'payment_type', 'payment_status', 'notes', 'created_at'
    ]);
    await sheetsService.ensureSheetExists('EXPENSES', [
      'expense_id', 'category', 'amount', 'description', 'payment_method', 'created_by', 'created_at'
    ]);
    await sheetsService.ensureSheetExists('SUPPLIERS', [
      'supplier_id', 'supplier_name', 'contact_person', 'phone', 'email', 'address', 'notes'
    ]);

    // 1. Create Admin User
    const admin = await UserService.getByEmail("admin@greenvault.io");
    if (!admin) {
      await UserService.createUser({
        name: "Head of Operations",
        email: "admin@greenvault.io",
        role: "Admin",
        password_hash: "admin123", // Will be hashed in UserService
        status: "Active",
      });
    }

    // 2. Add sample products
    const products = await InventoryService.getAll();
    if (products.length === 0) {
      await InventoryService.addProduct({
        sku: "GV-FL-001",
        barcode: "1000001",
        strain_name: "Blue Dream",
        category: "Flower",
        thc_percent: 18.5,
        cbd_percent: 0.1,
        supplier: "Green Labs Co.",
        batch_number: "BLD-2024-X",
        purchase_cost: 5.00,
        selling_price: 12.00,
        stock_quantity: 500,
        unit: "g",
        min_stock: 50,
        location: "Aisle A1",
        image_url: "",
        expiry_date: "2025-12-31",
        notes: "High quality sativa dominant",
      });
      
      await InventoryService.addProduct({
        sku: "GV-ED-001",
        barcode: "2000001",
        strain_name: "Peach Rings (100mg)",
        category: "Edibles",
        thc_percent: 0,
        cbd_percent: 0,
        supplier: "Sweet Leaf",
        batch_number: "ED-PR-001",
        purchase_cost: 8.00,
        selling_price: 25.00,
        stock_quantity: 50,
        unit: "unit",
        min_stock: 10,
        location: "Fridge B2",
        image_url: "",
        expiry_date: "2024-08-15",
        notes: "Fast acting",
      });
    }

    // 3. Add sample customers
    const customers = await CustomerService.getAll();
    if (customers.length === 0) {
      await CustomerService.addCustomer({
        full_name: "John Doe",
        phone: "555-0101",
        email: "john@example.com",
        total_orders: 0,
        total_spent: 0,
        loyalty_points: 100,
        favorite_products: "Blue Dream",
        tags: "VIP",
        last_purchase: "",
        notes: "Initial sample customer",
      });
    }

    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}
