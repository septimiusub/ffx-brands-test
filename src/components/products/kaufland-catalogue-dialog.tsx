"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import { searchKauflandProducts, type KauflandProduct } from "@/lib/algolia";

interface KauflandCatalogueDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (product: KauflandProduct) => void;
}

export function KauflandCatalogueDialog({
  open,
  onOpenChange,
  onSelect,
}: KauflandCatalogueDialogProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<KauflandProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const doSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    try {
      const hits = await searchKauflandProducts(searchQuery);
      setResults(hits);
      setHasSearched(true);
    } catch {
      setResults([]);
      setHasSearched(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => doSearch(query), 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, doSearch]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setResults([]);
      setHasSearched(false);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent variant="glass" className="max-w-lg max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Kaufland Catalogue</DialogTitle>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products (e.g. lapte, pâine, brânză)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-8"
            autoFocus
          />
        </div>

        <div className="flex-1 overflow-y-auto min-h-[200px]">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Spinner className="h-6 w-6 text-muted-foreground" />
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1">
              {results.map((product) => (
                <button
                  key={product.objectID}
                  type="button"
                  className="w-full flex items-center gap-3 rounded-md px-3 py-2.5 text-left hover:bg-accent/50 transition-colors"
                  onClick={() => onSelect(product)}
                >
                  <Avatar className="h-10 w-10 rounded flex-shrink-0">
                    <AvatarImage src={product.image_url} alt={product.product_name} />
                    <AvatarFallback className="rounded text-xs">
                      {product.product_name?.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-sm truncate">
                      {product.product_name}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {[product.brand || product.producer, product.collection]
                        .filter(Boolean)
                        .join(" · ")}
                      {product.weight && product.unit && (
                        <> · {product.weight} {product.unit}</>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : hasSearched ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Search className="h-8 w-8 mb-2 opacity-40" />
              <p className="text-sm">No products found</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Search className="h-8 w-8 mb-2 opacity-40" />
              <p className="text-sm">Type to search the Kaufland catalogue</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
