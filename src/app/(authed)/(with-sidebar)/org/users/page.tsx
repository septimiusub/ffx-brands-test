"use client";

import { useState, useMemo } from "react";
import { Plus, MoreHorizontal, Trash2, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { useOrg } from "@/providers/org-provider";
import { useAuth } from "@/providers/auth-provider";
import { getUsers, updateUser } from "@/data/repository";
import { addUserSchema, type AddUserFormData } from "@/lib/schemas";
import type { User, Role } from "@/types";
import { toast } from "sonner";

export default function UsersPage() {
  const { activeOrg, canCreate, canDelete } = useOrg();
  const { user: currentUser } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const form = useForm<AddUserFormData>({
    resolver: zodResolver(addUserSchema),
    defaultValues: {
      email: "",
      role: "manager",
    },
  });

  const orgUsers = useMemo(() => {
    if (!activeOrg) return [];
    const allUsers = getUsers();
    return allUsers.filter((user) =>
      user.memberships.some((m) => m.orgId === activeOrg.id)
    );
  }, [activeOrg, refreshKey]);

  const getMembershipForOrg = (user: User) => {
    if (!activeOrg) return null;
    return user.memberships.find((m) => m.orgId === activeOrg.id);
  };

  const adminCount = orgUsers.filter((u) => {
    const membership = getMembershipForOrg(u);
    return membership?.role === "admin" && membership?.status === "active";
  }).length;

  const handleAddUser = (data: AddUserFormData) => {
    // In a real app, this would send an invitation
    toast.success(`Invitation sent to ${data.email}`);
    setIsDialogOpen(false);
    form.reset();
  };

  const handleRemoveUser = (userId: string) => {
    if (!activeOrg) return;

    const user = orgUsers.find((u) => u.id === userId);
    const membership = user && getMembershipForOrg(user);

    if (membership?.role === "admin" && adminCount <= 1) {
      toast.error("Cannot remove the last admin");
      return;
    }

    if (userId === currentUser?.id) {
      toast.error("Cannot remove yourself");
      return;
    }

    // Remove membership
    const updatedMemberships =
      user?.memberships.filter((m) => m.orgId !== activeOrg.id) || [];
    updateUser(userId, { memberships: updatedMemberships });
    setRefreshKey((k) => k + 1);
    toast.success("User removed from organization");
  };

  const handleChangeRole = (userId: string, newRole: Role) => {
    if (!activeOrg) return;

    const user = orgUsers.find((u) => u.id === userId);
    const membership = user && getMembershipForOrg(user);

    if (membership?.role === "admin" && newRole !== "admin" && adminCount <= 1) {
      toast.error("Cannot demote the last admin");
      return;
    }

    const updatedMemberships = user?.memberships.map((m) =>
      m.orgId === activeOrg.id ? { ...m, role: newRole } : m
    );
    updateUser(userId, { memberships: updatedMemberships });
    setRefreshKey((k) => k + 1);
    toast.success("Role updated");
  };

  if (orgUsers.length === 0) {
    return (
      <div className="space-y-6">
        <PageHeader title="Users" description="Manage organization members" />
        <EmptyState
          icon={Users}
          title="No users found"
          description="There are no users in this organization."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage organization members"
        action={
          canCreate("users")
            ? {
                label: "Add user",
                icon: Plus,
                onClick: () => setIsDialogOpen(true),
              }
            : undefined
        }
      />

      <div className="rounded-md border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-[var(--glass-blur)] shadow-[var(--glass-shadow-inset)]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orgUsers.map((user) => {
              const membership = getMembershipForOrg(user);
              if (!membership) return null;

              const initials = user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);

              const isCurrentUser = user.id === currentUser?.id;

              return (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">
                          {user.name}
                          {isCurrentUser && (
                            <Badge variant="outline" className="ml-2">
                              You
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {canCreate("users") && !isCurrentUser ? (
                      <Select
                        value={membership.role}
                        onValueChange={(value: Role) =>
                          handleChangeRole(user.id, value)
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="analyst">Analyst</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Badge variant="secondary" className="capitalize">
                        {membership.role}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={membership.status} />
                  </TableCell>
                  <TableCell>
                    {canDelete("users") && !isCurrentUser && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleRemoveUser(user.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Remove
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent variant="glass">
          <DialogHeader>
            <DialogTitle>Add User</DialogTitle>
            <DialogDescription>
              Invite a new user to join this organization
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleAddUser)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        placeholder="user@example.com"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="analyst">Analyst</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Send Invitation</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
