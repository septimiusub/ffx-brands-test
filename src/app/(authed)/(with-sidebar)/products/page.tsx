"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Plus, Package, MoreHorizontal, Pencil, Trash2, Search, Eye, CheckCircle2, ChevronDown, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { KauflandCatalogueDialog } from "@/components/products/kaufland-catalogue-dialog";
import type { KauflandProduct } from "@/lib/algolia";
import { useOrg } from "@/providers/org-provider";
import { getProductsByOrg, deleteProduct } from "@/data/repository";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProductsPage() {
  const router = useRouter();
  const { activeOrg, canCreate, canDelete } = useOrg();
  const [refreshKey, setRefreshKey] = useState(0);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [catalogueOpen, setCatalogueOpen] = useState(false);

  const handleCatalogueSelect = (product: KauflandProduct) => {
    sessionStorage.setItem("kaufland-prefill", JSON.stringify(product));
    setCatalogueOpen(false);
    router.push("/products/new");
  };

  const products = useMemo(
    () => (activeOrg ? getProductsByOrg(activeOrg.id) : []),
    [activeOrg, refreshKey]
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "draft" | "archived">("all");

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brandName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [products, searchQuery, statusFilter]);

  const handleDelete = (productId: string) => {
    setPendingDeleteId(productId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (pendingDeleteId) {
      deleteProduct(pendingDeleteId);
      setRefreshKey((k) => k + 1);
    }
    setDeleteDialogOpen(false);
    setPendingDeleteId(null);
  };

  const addProductDropdown = canCreate("products") ? (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add product
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" variant="glass">
        <DropdownMenuItem onClick={() => router.push("/products/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New product
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setCatalogueOpen(true)}>
          <Store className="mr-2 h-4 w-4" />
          From Kaufland catalogue
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ) : null;

  if (products.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Products"
          description="Manage your brand's products"
        >
          {addProductDropdown}
        </PageHeader>
        <EmptyState
          icon={Package}
          title="No products yet"
          description="Add your first product to link it with FoodFix ingredients and create promotions."
          action={
            canCreate("products")
              ? {
                  label: "Add product",
                  onClick: () => setCatalogueOpen(true),
                }
              : undefined
          }
        />
        <KauflandCatalogueDialog
          open={catalogueOpen}
          onOpenChange={setCatalogueOpen}
          onSelect={handleCatalogueSelect}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage your brand's products"
      >
        {addProductDropdown}
      </PageHeader>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as typeof statusFilter)}>
          <TabsList>
            <TabsTrigger value="all">
              All
              <span className="ml-1 text-xs text-muted-foreground">({products.length})</span>
            </TabsTrigger>
            <TabsTrigger value="active">
              Active
              <span className="ml-1 text-xs text-muted-foreground">
                ({products.filter((p) => p.status === "active").length})
              </span>
            </TabsTrigger>
            <TabsTrigger value="draft">
              Draft
              <span className="ml-1 text-xs text-muted-foreground">
                ({products.filter((p) => p.status === "draft").length})
              </span>
            </TabsTrigger>
            <TabsTrigger value="archived">
              Archived
              <span className="ml-1 text-xs text-muted-foreground">
                ({products.filter((p) => p.status === "archived").length})
              </span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <div className="rounded-md border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-[var(--glass-blur)] shadow-[var(--glass-shadow-inset)]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Label</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => {
              return (
                <TableRow
                  key={product.id}
                  className="cursor-pointer"
                  onClick={() => router.push(`/products/${product.id}`)}
                >
                  <TableCell>
                    <Avatar className="h-10 w-10 rounded">
                      <AvatarImage src={product.imageUrl} alt={product.name} />
                      <AvatarFallback className="rounded">
                        {product.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{product.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {product.brandName}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <p className="text-sm text-muted-foreground truncate">
                      {product.labelInfo || "—"}
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <StatusBadge status={product.status} />
                      {product.orchestrationStatus === "ready" && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(product.updatedAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/products/${product.id}`);
                          }}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/products/${product.id}/edit`);
                          }}
                        >
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        {canDelete("products") && (
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(product.id);
                            }}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <ConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
        confirmLabel="Delete"
        confirmVariant="destructive"
      />

      <KauflandCatalogueDialog
        open={catalogueOpen}
        onOpenChange={setCatalogueOpen}
        onSelect={handleCatalogueSelect}
      />
    </div>
  );
}
