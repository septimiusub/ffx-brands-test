"use client";

import { useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { ProductForm } from "@/components/products/product-form";
import { useOrg } from "@/providers/org-provider";
import { createProduct, runOrchestration } from "@/data/repository";
import { toast } from "sonner";
import type { ProductFormData } from "@/lib/schemas";

export default function NewProductPage() {
  const router = useRouter();
  const { activeOrg, canCreate } = useOrg();
  const [isLoading, setIsLoading] = useState(false);

  const prefillData = useMemo<Partial<ProductFormData> | undefined>(() => {
    try {
      const raw = sessionStorage.getItem("kaufland-prefill");
      if (!raw) return undefined;
      sessionStorage.removeItem("kaufland-prefill");
      const product = JSON.parse(raw);
      const labelParts = [product.collection, product.section, product.weight && product.unit ? `${product.weight} ${product.unit}` : null].filter(Boolean);
      return {
        name: product.product_name || "",
        brandName: product.brand || product.producer || "",
        imageUrl: product.image_url || "",
        labelInfo: labelParts.join(" · "),
      };
    } catch {
      return undefined;
    }
  }, []);

  if (!canCreate("products")) {
    router.push("/products");
    return null;
  }

  const handleSubmit = useCallback(
    (data: ProductFormData) => {
      if (!activeOrg) return;

      setIsLoading(true);

      // Clean empty nutrition object
      const nutrition = data.nutrition && Object.values(data.nutrition).some((v) => v != null)
        ? data.nutrition
        : undefined;

      const product = createProduct({
        ...data,
        orgId: activeOrg.id,
        nutrition,
        allergens: data.allergens || "",
        externalLink: data.externalLink || "",
        orchestrationStatus: "pending",
      });

      toast.loading("Generating branded product page...", { id: "orchestration" });

      setTimeout(() => {
        runOrchestration(product.id);
        toast.success("Branded product page ready!", { id: "orchestration" });
        setIsLoading(false);
        router.push(`/products/${product.id}`);
      }, 1500);
    },
    [activeOrg, router]
  );

  const handleCancel = () => {
    router.push("/products");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Add Product"
        description="Create a new product for your brand"
      />

      <Card variant="glass">
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
        </CardHeader>
        <CardContent>
          <ProductForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isLoading}
            prefillData={prefillData}
          />
        </CardContent>
      </Card>
    </div>
  );
}
