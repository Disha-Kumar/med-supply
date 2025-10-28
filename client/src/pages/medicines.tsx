import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Plus, Search, Pill } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AddMedicineDialog } from "@/components/add-medicine-dialog";
import type { Medicine } from "@shared/schema";

export default function Medicines() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const { data: medicines, isLoading } = useQuery<Medicine[]>({
    queryKey: ["/api/medicines"],
  });

  const filteredMedicines = medicines?.filter((medicine) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      medicine.name.toLowerCase().includes(searchLower) ||
      medicine.genericName.toLowerCase().includes(searchLower) ||
      medicine.manufacturer.toLowerCase().includes(searchLower) ||
      medicine.batchNumber.toLowerCase().includes(searchLower)
    );
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-56" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight" data-testid="text-page-title">
            Medicine Catalog
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Browse and manage medicine product information
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} data-testid="button-add-medicine">
          <Plus className="h-4 w-4 mr-2" />
          Add Medicine
        </Button>
      </div>

      <div className="flex items-center gap-2 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search medicines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-medicines"
          />
        </div>
      </div>

      {!filteredMedicines || filteredMedicines.length === 0 ? (
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <p className="text-muted-foreground">
                {searchQuery ? "No medicines found matching your search" : "No medicines yet"}
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredMedicines.map((medicine) => (
            <Card key={medicine.id} className="hover-elevate" data-testid={`card-medicine-${medicine.name}`}>
              <CardHeader className="pb-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 flex-shrink-0">
                    <Pill className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg font-semibold mb-1">{medicine.name}</CardTitle>
                    <CardDescription className="text-sm">{medicine.genericName}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      Batch
                    </p>
                    <p className="font-mono font-medium mt-1">{medicine.batchNumber}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      Manufacturer
                    </p>
                    <p className="font-medium mt-1 truncate" title={medicine.manufacturer}>
                      {medicine.manufacturer}
                    </p>
                  </div>
                </div>
                {medicine.description && (
                  <div className="pt-3 border-t">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      Description
                    </p>
                    <p className="text-sm line-clamp-2">{medicine.description}</p>
                  </div>
                )}
                {medicine.regulatoryInfo && (
                  <div className="pt-2">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      Regulatory Info
                    </p>
                    <p className="text-sm">{medicine.regulatoryInfo}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <AddMedicineDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </div>
  );
}
