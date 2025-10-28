import { useQuery } from "@tanstack/react-query";
import { StatCard } from "@/components/stat-card";
import { Package, ShoppingCart, Truck, AlertTriangle, TrendingUp, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { InventoryWithMedicine, Order, Shipment } from "@shared/schema";

export default function Dashboard() {
  const { data: inventory, isLoading: inventoryLoading } = useQuery<InventoryWithMedicine[]>({
    queryKey: ["/api/inventory"],
  });

  const { data: orders, isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
  });

  const { data: shipments, isLoading: shipmentsLoading } = useQuery<Shipment[]>({
    queryKey: ["/api/shipments"],
  });

  const isLoading = inventoryLoading || ordersLoading || shipmentsLoading;

  // Calculate stats
  const totalInventoryValue = inventory?.reduce((sum, item) => {
    const quantity = item.quantity || 0;
    return sum + (quantity * 50); // Assuming average price of $50
  }, 0) || 0;

  const lowStockItems = inventory?.filter(item => 
    item.quantity < item.lowStockThreshold
  ).length || 0;

  const activeOrders = orders?.filter(order => 
    order.status !== "delivered"
  ).length || 0;

  const pendingShipments = shipments?.filter(shipment => 
    shipment.status === "pending" || shipment.status === "in_transit"
  ).length || 0;

  const recentOrders = orders?.slice(0, 5) || [];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight" data-testid="text-page-title">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-2">
          Overview of your supply chain operations
        </p>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Inventory Value"
          value={`$${totalInventoryValue.toLocaleString()}`}
          icon={Package}
          iconColor="bg-blue-600"
          trend={{ value: "+12% from last month", isPositive: true }}
        />
        <StatCard
          title="Active Orders"
          value={activeOrders}
          icon={ShoppingCart}
          iconColor="bg-green-600"
        />
        <StatCard
          title="Pending Shipments"
          value={pendingShipments}
          icon={Truck}
          iconColor="bg-purple-600"
        />
        <StatCard
          title="Low Stock Items"
          value={lowStockItems}
          icon={AlertTriangle}
          iconColor="bg-red-600"
        />
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
            <CardTitle className="text-lg font-semibold">Recent Orders</CardTitle>
            <Activity className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">
                No orders yet
              </p>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between py-2 border-b last:border-0"
                    data-testid={`order-item-${order.orderNumber}`}
                  >
                    <div>
                      <p className="text-sm font-medium font-mono">{order.orderNumber}</p>
                      <p className="text-xs text-muted-foreground">{order.customerName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">${order.totalAmount}</p>
                      <p className="text-xs text-muted-foreground capitalize">{order.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
            <CardTitle className="text-lg font-semibold">Inventory Alerts</CardTitle>
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            {lowStockItems === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">
                All items are well stocked
              </p>
            ) : (
              <div className="space-y-4">
                {inventory
                  ?.filter(item => item.quantity < item.lowStockThreshold)
                  .slice(0, 5)
                  .map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-2 border-b last:border-0"
                      data-testid={`alert-item-${item.medicine.name}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.medicine.name}</p>
                        <p className="text-xs text-muted-foreground">{item.location}</p>
                      </div>
                      <div className="text-right ml-4">
                        <p className="text-sm font-semibold text-red-600">
                          {item.quantity} units
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Min: {item.lowStockThreshold}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Quick Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                Total Medicines
              </p>
              <p className="text-2xl font-semibold">{inventory?.length || 0}</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                Total Orders
              </p>
              <p className="text-2xl font-semibold">{orders?.length || 0}</p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                Total Shipments
              </p>
              <p className="text-2xl font-semibold">{shipments?.length || 0}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
