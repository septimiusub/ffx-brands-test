"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import type { Organization, Membership, Role, Resource } from "@/types";
import { hasPermission } from "@/types";
import { useAuth } from "./auth-provider";
import { getSession, setSession, getOrganizationById } from "@/data/repository";
import { track } from "@/lib/analytics";

interface OrgContextValue {
  activeOrg: Organization | null;
  activeMembership: Membership | null;
  role: Role | null;
  isLoading: boolean;
  setActiveOrg: (orgId: string) => void;
  clearActiveOrg: () => void;
  can: (resource: Resource, action: "view" | "create" | "edit" | "delete") => boolean;
  canEdit: (resource: Resource) => boolean;
  canCreate: (resource: Resource) => boolean;
  canDelete: (resource: Resource) => boolean;
}

const OrgContext = createContext<OrgContextValue | null>(null);

export function useOrg() {
  const context = useContext(OrgContext);
  if (!context) {
    throw new Error("useOrg must be used within an OrgProvider");
  }
  return context;
}

interface OrgProviderProps {
  children: React.ReactNode;
}

export function OrgProvider({ children }: OrgProviderProps) {
  const { user } = useAuth();
  const [activeOrg, setActiveOrgState] = useState<Organization | null>(null);
  const [activeMembership, setActiveMembership] = useState<Membership | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setActiveOrgState(null);
      setActiveMembership(null);
      setIsLoading(false);
      return;
    }

    // Check for existing active org in session
    const session = getSession();
    if (session?.activeOrgId) {
      const membership = user.memberships.find(
        (m) => m.orgId === session.activeOrgId && m.status === "active"
      );
      if (membership) {
        const org = getOrganizationById(session.activeOrgId);
        if (org) {
          setActiveOrgState(org);
          setActiveMembership(membership);
        }
      }
    }
    setIsLoading(false);
  }, [user]);

  const setActiveOrg = useCallback(
    (orgId: string) => {
      if (!user) return;

      const membership = user.memberships.find(
        (m) => m.orgId === orgId && m.status === "active"
      );
      if (!membership) return;

      const org = getOrganizationById(orgId);
      if (!org) return;

      // Update session
      const session = getSession();
      setSession({
        userId: session?.userId || user.id,
        activeOrgId: orgId,
      });

      setActiveOrgState(org);
      setActiveMembership(membership);
      track("org_switched", { orgId, orgName: org.name });
    },
    [user]
  );

  const clearActiveOrg = useCallback(() => {
    const session = getSession();
    if (session) {
      setSession({
        ...session,
        activeOrgId: null,
      });
    }
    setActiveOrgState(null);
    setActiveMembership(null);
  }, []);

  const role = activeMembership?.role ?? null;

  const can = useCallback(
    (resource: Resource, action: "view" | "create" | "edit" | "delete") => {
      if (!role) return false;
      return hasPermission(role, resource, action);
    },
    [role]
  );

  const canEdit = useCallback(
    (resource: Resource) => can(resource, "edit"),
    [can]
  );

  const canCreate = useCallback(
    (resource: Resource) => can(resource, "create"),
    [can]
  );

  const canDelete = useCallback(
    (resource: Resource) => can(resource, "delete"),
    [can]
  );

  const value = useMemo(
    () => ({
      activeOrg,
      activeMembership,
      role,
      isLoading,
      setActiveOrg,
      clearActiveOrg,
      can,
      canEdit,
      canCreate,
      canDelete,
    }),
    [activeOrg, activeMembership, role, isLoading, setActiveOrg, clearActiveOrg, can, canEdit, canCreate, canDelete]
  );

  return <OrgContext.Provider value={value}>{children}</OrgContext.Provider>;
}
