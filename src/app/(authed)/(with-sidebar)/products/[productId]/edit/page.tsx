"use client";

import { useState, useMemo, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { ProductForm } from "@/components/products/product-form";
import { useOrg } from "@/providers/org-provider";
import { getProductById, updateProduct, runOrchestration } from "@/data/repository";
import { toast } from "sonner";
import type { ProductFormData } from "@/lib/schemas";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const { canEdit } = useOrg();
  const [isLoading, setIsLoading] = useState(false);

  const productId = params.productId as string;
  const product = useMemo(() => getProductById(productId), [productId]);

  if (!product) {
    router.push("/products");
    return null;
  }

  const isReadOnly = !canEdit("products");

  const handleSubmit = useCallback(
    (data: ProductFormData) => {
      setIsLoading(true);

      // Clean empty nutrition object
      const nutrition = data.nutrition && Object.values(data.nutrition).some((v) => v != null)
        ? data.nutrition
        : undefined;

      // Save with pending orchestration — label save triggers re-orchestration
      updateProduct(productId, {
        ...data,
        nutrition,
        allergens: data.allergens || "",
        externalLink: data.externalLink || "",
        orchestrationStatus: "pending",
      });

      toast.loading("Generating branded product page...", { id: "orchestration" });

      // Mock orchestration delay
      setTimeout(() => {
        runOrchestration(productId);
        toast.success("Branded product page updated!", { id: "orchestration" });
        setIsLoading(false);
        router.push(`/products/${productId}`);
      }, 1500);
    },
    [productId, router]
  );

  const handleCancel = () => {
    router.push(`/products/${productId}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <PageHeader
          title={isReadOnly ? "View Product" : "Edit Product"}
          description={product.name}
        />
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
        </CardHeader>
        <CardContent>
          <ProductForm
            initialData={product}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isLoading}
            disabled={isReadOnly}
          />
        </CardContent>
      </Card>
    </div>
  );
}
