"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { useOrg } from "@/providers/org-provider";
import { updateOrganization, getOrganizationById } from "@/data/repository";
import { orgSettingsSchema, type OrgSettingsFormData } from "@/lib/schemas";
import { toast } from "sonner";
import {
  Globe,
  Mail,
  MapPin,
  Coins,
  Building2,
  ExternalLink,
  Pencil,
  ImageIcon,
} from "lucide-react";

export default function OrgSettingsPage() {
  const { activeOrg, canEdit, setActiveOrg } = useOrg();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<OrgSettingsFormData>({
    resolver: zodResolver(orgSettingsSchema),
    defaultValues: {
      name: activeOrg?.name || "",
      description: activeOrg?.description || "",
      logoUrl: activeOrg?.logoUrl || "",
      websiteUrl: activeOrg?.websiteUrl || "",
      contactEmail: activeOrg?.contactEmail || "",
    },
  });

  const isReadOnly = !canEdit("orgSettings");

  const onSubmit = (data: OrgSettingsFormData) => {
    if (!activeOrg) return;

    setIsLoading(true);
    const updated = updateOrganization(activeOrg.id, {
      name: data.name,
      description: data.description || "",
      logoUrl: data.logoUrl || "",
      websiteUrl: data.websiteUrl || "",
      contactEmail: data.contactEmail,
    });

    if (updated) {
      setActiveOrg(activeOrg.id);
      toast.success("Organization settings updated");
    }
    setIsLoading(false);
  };

  if (!activeOrg) return null;

  const watchedName = form.watch("name");
  const watchedDescription = form.watch("description");
  const watchedLogoUrl = form.watch("logoUrl");
  const watchedWebsiteUrl = form.watch("websiteUrl");
  const watchedContactEmail = form.watch("contactEmail");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Brand"
        description="Manage your brand profile and settings"
      />

      {/* Hero Brand Card */}
      <Card variant="glass-primary" className="overflow-hidden">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            {/* Avatar */}
            <div className="relative group shrink-0">
              <Avatar className="h-24 w-24 ring-2 ring-primary/20 ring-offset-2 ring-offset-background">
                <AvatarImage src={watchedLogoUrl} alt={watchedName} />
                <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                  {watchedName.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {!isReadOnly && (
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <ImageIcon className="h-5 w-5 text-white" />
                </div>
              )}
            </div>

            {/* Brand Info */}
            <div className="flex-1 text-center sm:text-left min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <h2 className="text-2xl font-bold tracking-tight truncate">
                  {watchedName}
                </h2>
                {!isReadOnly && (
                  <Badge variant="outline" className="w-fit mx-auto sm:mx-0 text-xs gap-1">
                    <Pencil className="h-3 w-3" />
                    Admin
                  </Badge>
                )}
              </div>

              {watchedDescription && (
                <p className="text-muted-foreground mt-1 line-clamp-2 max-w-xl">
                  {watchedDescription}
                </p>
              )}

              {/* Quick Info Row */}
              <div className="flex flex-wrap items-center gap-3 mt-3 justify-center sm:justify-start">
                {watchedWebsiteUrl && (
                  <a
                    href={watchedWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    {watchedWebsiteUrl.replace(/^https?:\/\//, "")}
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </a>
                )}

                {watchedContactEmail && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Mail className="h-3.5 w-3.5" />
                    {watchedContactEmail}
                  </span>
                )}
              </div>

              {/* Countries & Currency */}
              <div className="flex flex-wrap items-center gap-2 mt-3 justify-center sm:justify-start">
                {activeOrg.defaultCountries?.map((country) => (
                  <Badge
                    key={country}
                    variant="secondary"
                    className="gap-1 text-xs"
                  >
                    <MapPin className="h-3 w-3" />
                    {country}
                  </Badge>
                ))}
                {activeOrg.defaultCurrency && (
                  <Badge variant="secondary" className="gap-1 text-xs">
                    <Coins className="h-3 w-3" />
                    {activeOrg.defaultCurrency}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Settings Form */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Tabs defaultValue="profile" className="space-y-4">
            <TabsList variant="line">
              <TabsTrigger value="profile">
                <Building2 className="h-4 w-4" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="contact">
                <Globe className="h-4 w-4" />
                Contact & Region
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card variant="glass">
                <CardHeader>
                  <CardTitle>Brand Profile</CardTitle>
                  <CardDescription>
                    Your brand identity as seen by partners and on the FoodFix
                    platform
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Brand Name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            disabled={isReadOnly}
                            placeholder="Your brand name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bio</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            rows={3}
                            disabled={isReadOnly}
                            placeholder="Tell people about your brand..."
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Separator />

                  <FormField
                    control={form.control}
                    name="logoUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Logo URL</FormLabel>
                        <FormControl>
                          <div className="flex gap-3 items-start">
                            <Avatar className="h-12 w-12 shrink-0 ring-1 ring-border">
                              <AvatarImage
                                src={field.value}
                                alt="Logo preview"
                              />
                              <AvatarFallback className="text-xs bg-muted">
                                <ImageIcon className="h-4 w-4 text-muted-foreground" />
                              </AvatarFallback>
                            </Avatar>
                            <Input
                              {...field}
                              disabled={isReadOnly}
                              placeholder="https://..."
                              className="flex-1"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {!isReadOnly && (
                    <div className="flex justify-end pt-2">
                      <Button type="submit" disabled={isLoading}>
                        {isLoading ? "Saving..." : "Save Changes"}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contact & Region Tab */}
            <TabsContent value="contact">
              <div className="grid gap-6 lg:grid-cols-2">
                <Card variant="glass">
                  <CardHeader>
                    <CardTitle>Contact</CardTitle>
                    <CardDescription>
                      How partners and the FoodFix team can reach you
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <FormField
                      control={form.control}
                      name="websiteUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Website</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              disabled={isReadOnly}
                              placeholder="https://yourbrand.com"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="contactEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="email"
                              disabled={isReadOnly}
                              placeholder="contact@yourbrand.com"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {!isReadOnly && (
                      <div className="flex justify-end pt-2">
                        <Button type="submit" disabled={isLoading}>
                          {isLoading ? "Saving..." : "Save Changes"}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card variant="glass">
                  <CardHeader>
                    <CardTitle>Region</CardTitle>
                    <CardDescription>
                      Default markets and currency for your campaigns
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium mb-2">
                        Default Markets
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeOrg.defaultCountries?.length > 0 ? (
                          activeOrg.defaultCountries.map((country) => (
                            <Badge
                              key={country}
                              variant="outline"
                              className="gap-1.5 py-1 px-3"
                            >
                              <MapPin className="h-3 w-3" />
                              {country}
                            </Badge>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            No markets configured
                          </p>
                        )}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <p className="text-sm font-medium mb-2">Currency</p>
                      <Badge
                        variant="outline"
                        className="gap-1.5 py-1 px-3"
                      >
                        <Coins className="h-3 w-3" />
                        {activeOrg.defaultCurrency || "EUR"}
                      </Badge>
                    </div>

                    <div className="rounded-lg bg-muted/50 p-3 mt-2">
                      <p className="text-xs text-muted-foreground">
                        Region settings are managed by FoodFix. Contact
                        support to update your default markets or currency.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </form>
      </Form>
    </div>
  );
}
