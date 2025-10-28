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
import { AddInventoryDialog } from "@/components/add-inventory-dialog";
import type { InventoryWithMedicine } from "@shared/schema";
import { format } from "date-fns";
import { Progress } from "@/components/ui/progress";

export default function Inventory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const { data: inventory, isLoading } = useQuery<InventoryWithMedicine[]>({
    queryKey: ["/api/inventory"],
  });

  const filteredInventory = inventory?.filter((item) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      item.medicine.name.toLowerCase().includes(searchLower) ||
      item.medicine.genericName.toLowerCase().includes(searchLower) ||
      item.medicine.batchNumber.toLowerCase().includes(searchLower) ||
      item.location.toLowerCase().includes(searchLower)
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
            Inventory Management
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Track and manage medicine stock levels
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} data-testid="button-add-inventory">
          <Plus className="h-4 w-4 mr-2" />
          Add Stock
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4 flex-wrap pb-4">
          <CardTitle className="text-lg font-semibold">Inventory Items</CardTitle>
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search medicines, batch, location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-inventory"
              />
            </div>
            <Button variant="outline" size="icon" data-testid="button-filter">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {!filteredInventory || filteredInventory.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {searchQuery ? "No items found matching your search" : "No inventory items yet"}
              </p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Medicine
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Batch Number
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Location
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Stock Level
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Expiry Date
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => {
                    const stockPercentage = (item.quantity / item.lowStockThreshold) * 100;
                    const isLowStock = item.quantity < item.lowStockThreshold;
                    const expiryDate = new Date(item.expiryDate);
                    const daysUntilExpiry = Math.ceil(
                      (expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                    );
                    const isExpiringSoon = daysUntilExpiry < 90;

                    return (
                      <TableRow key={item.id} data-testid={`row-inventory-${item.medicine.name}`}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{item.medicine.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {item.medicine.genericName}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-sm">{item.medicine.batchNumber}</span>
                        </TableCell>
                        <TableCell>{item.location}</TableCell>
                        <TableCell>
                          <div className="space-y-1 min-w-[120px]">
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-semibold">{item.quantity}</span>
                              <span className="text-xs text-muted-foreground">
                                / {item.lowStockThreshold}
                              </span>
                            </div>
                            <Progress
                              value={Math.min(stockPercentage, 100)}
                              className="h-1.5"
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{format(expiryDate, "MMM dd, yyyy")}</p>
                            {isExpiringSoon && (
                              <p className="text-xs text-red-600 dark:text-red-400">
                                {daysUntilExpiry} days left
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <StatusBadge
                            status={isLowStock ? "low" : "sufficient"}
                            type="inventory"
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <AddInventoryDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </div>
  );
}
