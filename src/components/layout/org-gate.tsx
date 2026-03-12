"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useOrg } from "@/providers/org-provider";
import { LoadingState } from "@/components/shared/loading-state";

interface OrgGateProps {
  children: React.ReactNode;
}

export function OrgGate({ children }: OrgGateProps) {
  const router = useRouter();
  const { activeOrg, isLoading } = useOrg();

  useEffect(() => {
    if (!isLoading && !activeOrg) {
      router.replace("/org");
    }
  }, [activeOrg, isLoading, router]);

  if (isLoading) {
    return <LoadingState fullScreen message="Loading organization..." />;
  }

  if (!activeOrg) {
    return <LoadingState fullScreen message="Redirecting to organization selection..." />;
  }

  return <>{children}</>;
}
