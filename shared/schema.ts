import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Medicine catalog
export const medicines = pgTable("medicines", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  genericName: text("generic_name").notNull(),
  batchNumber: text("batch_number").notNull(),
  manufacturer: text("manufacturer").notNull(),
  description: text("description"),
  regulatoryInfo: text("regulatory_info"),
});

export const insertMedicineSchema = createInsertSchema(medicines).omit({
  id: true,
});

export type InsertMedicine = z.infer<typeof insertMedicineSchema>;
export type Medicine = typeof medicines.$inferSelect;

// Inventory tracking
export const inventory = pgTable("inventory", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  medicineId: varchar("medicine_id").notNull(),
  quantity: integer("quantity").notNull(),
  location: text("location").notNull(),
  lowStockThreshold: integer("low_stock_threshold").notNull().default(100),
  expiryDate: timestamp("expiry_date").notNull(),
});

export const insertInventorySchema = createInsertSchema(inventory).omit({
  id: true,
}).extend({
  expiryDate: z.coerce.date(),
});

export type InsertInventory = z.infer<typeof insertInventorySchema>;
export type Inventory = typeof inventory.$inferSelect;

// Suppliers
export const suppliers = pgTable("suppliers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  supplierType: text("supplier_type").notNull(), // manufacturer, distributor
  contactPerson: text("contact_person").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
});

export const insertSupplierSchema = createInsertSchema(suppliers).omit({
  id: true,
});

export type InsertSupplier = z.infer<typeof insertSupplierSchema>;
export type Supplier = typeof suppliers.$inferSelect;

// Orders
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderNumber: text("order_number").notNull().unique(),
  supplierId: varchar("supplier_id").notNull(),
  status: text("status").notNull(), // pending, approved, shipped, delivered
  orderDate: timestamp("order_date").notNull().default(sql`now()`),
  expectedDeliveryDate: timestamp("expected_delivery_date"),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  customerType: text("customer_type").notNull(), // pharmacy, hospital, distributor
  customerName: text("customer_name").notNull(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  orderDate: true,
}).extend({
  expectedDeliveryDate: z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    z.coerce.date().optional()
  ),
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

// Order items (line items for each order)
export const orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull(),
  medicineId: varchar("medicine_id").notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
});

export const insertOrderItemSchema = createInsertSchema(orderItems).omit({
  id: true,
});

export type InsertOrderItem = z.infer<typeof insertOrderItemSchema>;
export type OrderItem = typeof orderItems.$inferSelect;

// Shipments
export const shipments = pgTable("shipments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull(),
  trackingNumber: text("tracking_number").notNull().unique(),
  status: text("status").notNull(), // pending, in_transit, delivered
  carrier: text("carrier").notNull(),
  dispatchDate: timestamp("dispatch_date"),
  estimatedArrival: timestamp("estimated_arrival"),
  actualDelivery: timestamp("actual_delivery"),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
});

export const insertShipmentSchema = createInsertSchema(shipments).omit({
  id: true,
}).extend({
  dispatchDate: z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    z.coerce.date().optional()
  ),
  estimatedArrival: z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    z.coerce.date().optional()
  ),
  actualDelivery: z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    z.coerce.date().optional()
  ),
});

export type InsertShipment = z.infer<typeof insertShipmentSchema>;
export type Shipment = typeof shipments.$inferSelect;

// Extended types for frontend (with joined data)
export type InventoryWithMedicine = Inventory & {
  medicine: Medicine;
};

export type OrderWithDetails = Order & {
  supplier: Supplier;
  items: (OrderItem & { medicine: Medicine })[];
};

export type ShipmentWithOrder = Shipment & {
  order: Order;
};
