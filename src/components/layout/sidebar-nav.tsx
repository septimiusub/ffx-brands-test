"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ChefHat,
  Crosshair,
  Megaphone,
  Building2,
  Users,
  CreditCard,
} from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { useOrg } from "@/providers/org-provider";

const mainNavItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    resource: "dashboard" as const,
  },
  {
    title: "Products",
    href: "/products",
    icon: Package,
    resource: "products" as const,
  },
  {
    title: "Recipes",
    href: "/recipes",
    icon: ChefHat,
    resource: "recipes" as const,
  },
  {
    title: "Campaigns",
    href: "/campaigns",
    icon: Crosshair,
    resource: "promotions" as const,
  },
  {
    title: "Promote",
    href: "/promote",
    icon: Megaphone,
    resource: "promotions" as const,
  },
];

const orgNavItems = [
  {
    title: "Organization",
    href: "/org/settings",
    icon: Building2,
    resource: "orgSettings" as const,
  },
  {
    title: "Users",
    href: "/org/users",
    icon: Users,
    resource: "users" as const,
  },
  {
    title: "Billing",
    href: "/billing/invoices",
    icon: CreditCard,
    resource: "billing" as const,
  },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { can } = useOrg();

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <SidebarGroup>
        <SidebarGroupLabel>Main</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {mainNavItems.map((item) => {
              if (!can(item.resource, "view")) return null;
              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.title}>
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>Organization</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {orgNavItems.map((item) => {
              if (!can(item.resource, "view")) return null;
              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.title}>
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  );
}
