import {
  type Medicine,
  type InsertMedicine,
  type Inventory,
  type InsertInventory,
  type Supplier,
  type InsertSupplier,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  type Shipment,
  type InsertShipment,
  type InventoryWithMedicine,
  type OrderWithDetails,
  type ShipmentWithOrder,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Medicine operations
  getMedicines(): Promise<Medicine[]>;
  getMedicine(id: string): Promise<Medicine | undefined>;
  createMedicine(medicine: InsertMedicine): Promise<Medicine>;

  // Inventory operations
  getInventory(): Promise<InventoryWithMedicine[]>;
  getInventoryItem(id: string): Promise<Inventory | undefined>;
  createInventoryItem(item: InsertInventory): Promise<Inventory>;

  // Supplier operations
  getSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;

  // Order operations
  getOrders(): Promise<OrderWithDetails[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;

  // Order items operations
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;

  // Shipment operations
  getShipments(): Promise<ShipmentWithOrder[]>;
  getShipment(id: string): Promise<Shipment | undefined>;
  createShipment(shipment: InsertShipment): Promise<Shipment>;
}

export class MemStorage implements IStorage {
  private medicines: Map<string, Medicine>;
  private inventory: Map<string, Inventory>;
  private suppliers: Map<string, Supplier>;
  private orders: Map<string, Order>;
  private orderItems: Map<string, OrderItem>;
  private shipments: Map<string, Shipment>;

  constructor() {
    this.medicines = new Map();
    this.inventory = new Map();
    this.suppliers = new Map();
    this.orders = new Map();
    this.orderItems = new Map();
    this.shipments = new Map();

    // Seed initial data
    this.seedData();
  }

  private async seedData() {
    // Seed suppliers
    const supplier1 = await this.createSupplier({
      name: "MedPharma International",
      supplierType: "manufacturer",
      contactPerson: "Sarah Johnson",
      email: "sarah.j@medpharma.com",
      phone: "+1 (555) 123-4567",
      address: "123 Pharma Street, New York, NY 10001",
    });

    const supplier2 = await this.createSupplier({
      name: "Global Health Distributors",
      supplierType: "distributor",
      contactPerson: "Michael Chen",
      email: "m.chen@globalhealthdist.com",
      phone: "+1 (555) 987-6543",
      address: "456 Medical Ave, San Francisco, CA 94102",
    });

    // Seed medicines
    const medicine1 = await this.createMedicine({
      name: "Paracetamol 500mg",
      genericName: "Acetaminophen",
      batchNumber: "BTH-2024-001",
      manufacturer: "MedPharma International",
      description: "Pain relief and fever reducer",
      regulatoryInfo: "FDA Approved - NDC 12345-678-90",
    });

    const medicine2 = await this.createMedicine({
      name: "Ibuprofen 400mg",
      genericName: "Ibuprofen",
      batchNumber: "BTH-2024-002",
      manufacturer: "MedPharma International",
      description: "Anti-inflammatory medication",
      regulatoryInfo: "FDA Approved - NDC 23456-789-01",
    });

    const medicine3 = await this.createMedicine({
      name: "Amoxicillin 250mg",
      genericName: "Amoxicillin",
      batchNumber: "BTH-2024-003",
      manufacturer: "Global Health Distributors",
      description: "Antibiotic for bacterial infections",
      regulatoryInfo: "FDA Approved - NDC 34567-890-12",
    });

    // Seed inventory
    await this.createInventoryItem({
      medicineId: medicine1.id,
      quantity: 1500,
      location: "Warehouse A, Shelf 12",
      lowStockThreshold: 200,
      expiryDate: new Date("2025-12-31"),
    });

    await this.createInventoryItem({
      medicineId: medicine2.id,
      quantity: 80,
      location: "Warehouse A, Shelf 13",
      lowStockThreshold: 150,
      expiryDate: new Date("2025-11-30"),
    });

    await this.createInventoryItem({
      medicineId: medicine3.id,
      quantity: 500,
      location: "Warehouse B, Shelf 5",
      lowStockThreshold: 100,
      expiryDate: new Date("2025-10-15"),
    });

    // Seed orders
    const order1 = await this.createOrder({
      orderNumber: "ORD-2024-001",
      supplierId: supplier1.id,
      status: "delivered",
      totalAmount: "2500.00",
      customerType: "hospital",
      customerName: "City General Hospital",
      expectedDeliveryDate: new Date("2024-11-15"),
    });

    const order2 = await this.createOrder({
      orderNumber: "ORD-2024-002",
      supplierId: supplier2.id,
      status: "shipped",
      totalAmount: "1800.00",
      customerType: "pharmacy",
      customerName: "HealthCare Pharmacy",
      expectedDeliveryDate: new Date("2024-11-20"),
    });

    const order3 = await this.createOrder({
      orderNumber: "ORD-2024-003",
      supplierId: supplier1.id,
      status: "pending",
      totalAmount: "3200.00",
      customerType: "distributor",
      customerName: "Regional Medical Supply Co",
      expectedDeliveryDate: new Date("2024-11-25"),
    });

    // Seed shipments
    await this.createShipment({
      orderId: order1.id,
      trackingNumber: "TRK-2024-001",
      status: "delivered",
      carrier: "FedEx",
      origin: "New York, NY",
      destination: "Boston, MA",
      dispatchDate: new Date("2024-11-10"),
      estimatedArrival: new Date("2024-11-15"),
      actualDelivery: new Date("2024-11-14"),
    });

    await this.createShipment({
      orderId: order2.id,
      trackingNumber: "TRK-2024-002",
      status: "in_transit",
      carrier: "UPS",
      origin: "San Francisco, CA",
      destination: "Seattle, WA",
      dispatchDate: new Date("2024-11-12"),
      estimatedArrival: new Date("2024-11-20"),
    });
  }

  // Medicine operations
  async getMedicines(): Promise<Medicine[]> {
    return Array.from(this.medicines.values());
  }

  async getMedicine(id: string): Promise<Medicine | undefined> {
    return this.medicines.get(id);
  }

  async createMedicine(insertMedicine: InsertMedicine): Promise<Medicine> {
    const id = randomUUID();
    const medicine: Medicine = { ...insertMedicine, id };
    this.medicines.set(id, medicine);
    return medicine;
  }

  // Inventory operations
  async getInventory(): Promise<InventoryWithMedicine[]> {
    const inventoryItems = Array.from(this.inventory.values());
    return inventoryItems.map((item) => {
      const medicine = this.medicines.get(item.medicineId);
      return {
        ...item,
        medicine: medicine || {
          id: item.medicineId,
          name: "Unknown",
          genericName: "Unknown",
          batchNumber: "N/A",
          manufacturer: "N/A",
          description: null,
          regulatoryInfo: null,
        },
      };
    });
  }

  async getInventoryItem(id: string): Promise<Inventory | undefined> {
    return this.inventory.get(id);
  }

  async createInventoryItem(insertItem: InsertInventory): Promise<Inventory> {
    const id = randomUUID();
    const item: Inventory = { ...insertItem, id };
    this.inventory.set(id, item);
    return item;
  }

  // Supplier operations
  async getSuppliers(): Promise<Supplier[]> {
    return Array.from(this.suppliers.values());
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    return this.suppliers.get(id);
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    const id = randomUUID();
    const supplier: Supplier = { ...insertSupplier, id };
    this.suppliers.set(id, supplier);
    return supplier;
  }

  // Order operations
  async getOrders(): Promise<OrderWithDetails[]> {
    const orders = Array.from(this.orders.values());
    return orders.map((order) => {
      const supplier = this.suppliers.get(order.supplierId);
      const items = Array.from(this.orderItems.values())
        .filter((item) => item.orderId === order.id)
        .map((item) => {
          const medicine = this.medicines.get(item.medicineId);
          return {
            ...item,
            medicine: medicine || {
              id: item.medicineId,
              name: "Unknown",
              genericName: "Unknown",
              batchNumber: "N/A",
              manufacturer: "N/A",
              description: null,
              regulatoryInfo: null,
            },
          };
        });

      return {
        ...order,
        supplier: supplier || {
          id: order.supplierId,
          name: "Unknown Supplier",
          supplierType: "manufacturer",
          contactPerson: "N/A",
          email: "N/A",
          phone: "N/A",
          address: "N/A",
        },
        items,
      };
    });
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      orderDate: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  // Order items operations
  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return Array.from(this.orderItems.values()).filter(
      (item) => item.orderId === orderId
    );
  }

  async createOrderItem(insertItem: InsertOrderItem): Promise<OrderItem> {
    const id = randomUUID();
    const item: OrderItem = { ...insertItem, id };
    this.orderItems.set(id, item);
    return item;
  }

  // Shipment operations
  async getShipments(): Promise<ShipmentWithOrder[]> {
    const shipments = Array.from(this.shipments.values());
    return shipments.map((shipment) => {
      const order = this.orders.get(shipment.orderId);
      return {
        ...shipment,
        order: order || {
          id: shipment.orderId,
          orderNumber: "Unknown",
          supplierId: "N/A",
          status: "pending",
          orderDate: new Date(),
          expectedDeliveryDate: null,
          totalAmount: "0",
          customerType: "pharmacy",
          customerName: "Unknown",
        },
      };
    });
  }

  async getShipment(id: string): Promise<Shipment | undefined> {
    return this.shipments.get(id);
  }

  async createShipment(insertShipment: InsertShipment): Promise<Shipment> {
    const id = randomUUID();
    const shipment: Shipment = { ...insertShipment, id };
    this.shipments.set(id, shipment);
    return shipment;
  }
}

export const storage = new MemStorage();
