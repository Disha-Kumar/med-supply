import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle, Clock, Package, Truck } from "lucide-react";

interface StatusBadgeProps {
  status: string;
  type?: "order" | "shipment" | "inventory";
}

export function StatusBadge({ status, type = "order" }: StatusBadgeProps) {
  const getStatusConfig = () => {
    const normalizedStatus = status.toLowerCase();
    
    if (type === "order") {
      switch (normalizedStatus) {
        case "pending":
          return {
            label: "Pending",
            icon: Clock,
            className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
          };
        case "approved":
          return {
            label: "Approved",
            icon: CheckCircle,
            className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
          };
        case "shipped":
          return {
            label: "Shipped",
            icon: Truck,
            className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
          };
        case "delivered":
          return {
            label: "Delivered",
            icon: Package,
            className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
          };
        default:
          return {
            label: status,
            icon: AlertCircle,
            className: "bg-muted text-muted-foreground",
          };
      }
    } else if (type === "shipment") {
      switch (normalizedStatus) {
        case "pending":
          return {
            label: "Pending",
            icon: Clock,
            className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
          };
        case "in_transit":
          return {
            label: "In Transit",
            icon: Truck,
            className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
          };
        case "delivered":
          return {
            label: "Delivered",
            icon: CheckCircle,
            className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
          };
        default:
          return {
            label: status,
            icon: AlertCircle,
            className: "bg-muted text-muted-foreground",
          };
      }
    } else {
      // inventory
      switch (normalizedStatus) {
        case "low":
          return {
            label: "Low Stock",
            icon: AlertCircle,
            className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
          };
        case "sufficient":
          return {
            label: "Sufficient",
            icon: CheckCircle,
            className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
          };
        default:
          return {
            label: status,
            icon: Package,
            className: "bg-muted text-muted-foreground",
          };
      }
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <Badge className={`${config.className} flex items-center gap-1 w-fit`} data-testid={`badge-${status.toLowerCase()}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
