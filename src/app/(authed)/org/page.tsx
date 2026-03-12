"use client";

import { useRouter } from "next/navigation";
import { Building2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { useAuth } from "@/providers/auth-provider";
import { useOrg } from "@/providers/org-provider";
import { getOrganizationById } from "@/data/repository";

export default function OrgPickerPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { setActiveOrg } = useOrg();

  if (!user) return null;

  const memberships = user.memberships;
  const activeMemberships = memberships.filter((m) => m.status === "active");

  const handleSelectOrg = (orgId: string) => {
    setActiveOrg(orgId);
    router.push("/dashboard");
  };

  const handleSignOut = () => {
    signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold">Welcome back, {user.name}</h1>
          <p className="text-muted-foreground mt-1">
            Select an organization to continue
          </p>
        </div>

        {activeMemberships.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No organizations"
            description="You don't have access to any organizations yet. Contact your administrator to get access."
            action={{
              label: "Sign out",
              onClick: handleSignOut,
            }}
          />
        ) : (
          <div className="grid gap-4">
            {memberships.map((membership) => {
              const org = getOrganizationById(membership.orgId);
              if (!org) return null;

              const isActive = membership.status === "active";

              return (
                <Card
                  key={membership.orgId}
                  variant="glass"
                  className={`transition-colors ${
                    isActive
                      ? "cursor-pointer hover:border-[var(--glass-border-primary)] hover:shadow-[var(--glass-shadow-glow)]"
                      : "opacity-60"
                  }`}
                  onClick={() => isActive && handleSelectOrg(membership.orgId)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={org.logoUrl} alt={org.name} />
                        <AvatarFallback>
                          {org.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{org.name}</CardTitle>
                          <StatusBadge status={membership.status} />
                        </div>
                        <CardDescription className="mt-1">
                          {org.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground capitalize">
                        Role: {membership.role}
                      </span>
                      {isActive && (
                        <Button size="sm" variant="glass-primary">
                          Open
                        </Button>
                      )}
                      {membership.status === "blocked" && (
                        <span className="text-sm text-red-500">
                          Access blocked
                        </span>
                      )}
                      {membership.status === "pending" && (
                        <span className="text-sm text-yellow-500">
                          Pending approval
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        <div className="mt-8 text-center">
          <Button variant="ghost" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
