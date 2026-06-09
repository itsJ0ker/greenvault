export type UserRole = 'Admin' | 'Manager' | 'Cashier' | 'Analyst';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password_hash: string;
  last_login: string;
  created_at: string;
  status: 'Active' | 'Inactive';
}

export type InventoryCategory = 'Flower' | 'Vape' | 'Concentrates' | 'Edibles' | 'Oil' | 'Hash' | 'Pre-roll' | 'Accessories';

export interface Product {
  id: string;
  sku: string;
  barcode: string;
  strain_name: string;
  category: InventoryCategory;
  thc_percent: number;
  cbd_percent: number;
  supplier: string;
  batch_number: string;
  purchase_cost: number;
  selling_price: number;
  stock_quantity: number;
  unit: 'g' | 'unit' | 'oz';
  min_stock: number;
  location: string;
  image_url: string;
  expiry_date: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface SaleItem {
  product_id: string;
  sku: string;
  name: string;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface Sale {
  sale_id: string;
  invoice_number: string;
  customer_id: string;
  cashier_id: string;
  items_json: SaleItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  payment_type: 'Cash' | 'Card' | 'Crypto' | 'Transfer' | 'Split' | 'UPI';
  payment_status: 'Paid' | 'Pending' | 'Partial';
  notes: string;
  created_at: string;
}

export interface Customer {
  customer_id: string;
  full_name: string;
  phone: string;
  email: string;
  total_orders: number;
  total_spent: number;
  loyalty_points: number;
  favorite_products: string; // JSON string or comma separated
  tags: string;
  last_purchase: string;
  notes: string;
  created_at: string;
}

export interface Expense {
  expense_id: string;
  category: string;
  amount: number;
  description: string;
  payment_method: string;
  created_by: string;
  created_at: string;
}

export interface Supplier {
  supplier_id: string;
  supplier_name: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

export interface InventoryLog {
  log_id: string;
  product_id: string;
  action: 'Restock' | 'Sale' | 'Adjustment' | 'Transfer' | 'Expiry';
  quantity_before: number;
  quantity_after: number;
  user_id: string;
  reason: string;
  timestamp: string;
}

export interface Setting {
  key: string;
  value: string;
}

export interface AuditLog {
  action_id: string;
  user_id: string;
  action: string;
  metadata: string; // JSON string
  ip_address: string;
  timestamp: string;
}
