import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/status-badge";
import { AddShipmentDialog } from "@/components/add-shipment-dialog";
import type { ShipmentWithOrder } from "@shared/schema";
import { format } from "date-fns";

export default function Shipments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const { data: shipments, isLoading } = useQuery<ShipmentWithOrder[]>({
    queryKey: ["/api/shipments"],
  });

  const filteredShipments = shipments?.filter((shipment) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      shipment.trackingNumber.toLowerCase().includes(searchLower) ||
      shipment.carrier.toLowerCase().includes(searchLower) ||
      shipment.order?.orderNumber.toLowerCase().includes(searchLower)
    );
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight" data-testid="text-page-title">
            Shipments
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Track shipments and delivery status in real-time
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} data-testid="button-add-shipment">
          <Plus className="h-4 w-4 mr-2" />
          Add Shipment
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 flex-wrap pb-4">
          <CardTitle className="text-lg font-semibold">All Shipments</CardTitle>
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tracking number, carrier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-shipments"
              />
            </div>
            <Button variant="outline" size="icon" data-testid="button-filter">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!filteredShipments || filteredShipments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchQuery ? "No shipments found matching your search" : "No shipments yet"}
              </p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Tracking Number
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Order
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Carrier
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Route
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Estimated Arrival
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredShipments.map((shipment) => (
                    <TableRow key={shipment.id} data-testid={`row-shipment-${shipment.trackingNumber}`}>
                      <TableCell>
                        <span className="font-mono font-medium">{shipment.trackingNumber}</span>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-sm">
                          {shipment.order?.orderNumber || "N/A"}
                        </span>
                      </TableCell>
                      <TableCell>{shipment.carrier}</TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{shipment.origin}</p>
                          <p className="text-xs text-muted-foreground">→ {shipment.destination}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {shipment.estimatedArrival
                          ? format(new Date(shipment.estimatedArrival), "MMM dd, yyyy")
                          : "TBD"}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={shipment.status} type="shipment" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AddShipmentDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </div>
  );
}
