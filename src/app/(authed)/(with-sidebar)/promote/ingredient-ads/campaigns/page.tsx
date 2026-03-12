"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PROMOTE_ROUTES } from "@/lib/promote-constants";

export default function IngredientAdsCampaignsPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(PROMOTE_ROUTES.ingredientAds.dashboard);
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <p className="text-muted-foreground">Redirecting...</p>
    </div>
  );
}
