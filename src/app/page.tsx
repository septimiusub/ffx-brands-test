import Link from "next/link";
import {
  UtensilsCrossed,
  Users,
  ShoppingCart,
  ChefHat,
  Search,
  Compass,
  Home,
  Video,
  BarChart3,
  Target,
  CreditCard,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Clock,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const metrics = [
  { label: "Home Cooks", value: "5M+", icon: Users },
  { label: "Average Brand ROI", value: "3.5x", icon: TrendingUp },
  { label: "Avg Time on Recipe", value: "8 min", icon: Clock },
  { label: "Brand Partners", value: "200+", icon: Handshake },
];

const journeySteps = [
  {
    title: "Discovery",
    description: "Promoted recipes in Search, Explore, and Home feed.",
    icon: Search,
  },
  {
    title: "Ingredient Selection",
    description: "Sponsored product suggestions inside recipe ingredients.",
    icon: ChefHat,
  },
  {
    title: "Grocery Planning",
    description: "Preferred brand products in shopping lists and baskets.",
    icon: ShoppingCart,
  },
  {
    title: "Cooking",
    description: "Video and banner ads inside the Cook Now experience.",
    icon: Video,
  },
];

const workspaceFeatures = [
  "Brand workspace with custom branding",
  "Team management & role permissions",
  "Product catalog management",
  "Campaign creation tools",
  "Promotion analytics dashboard",
  "Billing and invoices",
];

const targetingOptions = [
  "Dietary preferences",
  "Cooking skill level",
  "Ingredient interests",
  "Geographic region",
  "Shopping behavior",
];

const analyticsMetrics = [
  "Impressions",
  "Clicks",
  "Recipe opens",
  "Shopping list additions",
  "Checkout starts",
  "Campaign spend vs ROI",
];

const plans = [
  {
    name: "Light",
    price: "499",
    description: "Perfect for brands starting on FoodFix.",
    features: [
      "Full access to platform",
      "Manage products and recipes",
      "Create promotions",
      "Run video and banner ads",
      "Promotion analytics",
      "Organization workspace",
      "Team management",
    ],
    highlighted: false,
  },
  {
    name: "Platinum",
    price: "999",
    description: "Everything in Light, plus:",
    features: [
      "Dedicated account manager",
      "Campaign strategy support",
      "Priority brand onboarding",
      "Performance optimization guidance",
    ],
    highlighted: true,
  },
  {
    name: "Exclusive",
    price: "9,999",
    pricePrefix: "From",
    description: "For category leaders.",
    features: [
      "Own a product category in FoodFix",
      "Category-level ingredient influence",
      "Premium placements across the app",
      "Custom brand integrations",
      "Priority data insights",
      "Strategic partnership support",
    ],
    highlighted: false,
  },
];

export default function BrandsLandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-[var(--glass-border)] bg-[var(--glass-bg-heavy)] backdrop-blur-[var(--glass-blur-lg)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <UtensilsCrossed className="h-4 w-4" />
            </div>
            <span className="text-lg font-semibold">FoodFix</span>
            <Badge variant="secondary" className="ml-1">
              Brands
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/login">Book a Demo</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/50 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <Badge variant="outline" className="mb-6">
            FoodFix for Brands
          </Badge>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            Own the Moment People Decide What to Cook
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            FoodFix lets food brands influence real cooking decisions — from
            recipe discovery to ingredient selection and grocery checkout.
            Promote your products, recipes, and ads directly inside the cooking
            experience.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/login">
                Book a Demo
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {metrics.map((metric) => (
              <Card key={metric.label} variant="glass">
                <CardContent className="flex flex-col items-center gap-2 pt-6 text-center">
                  <metric.icon className="h-6 w-6 text-primary" />
                  <p className="text-3xl font-bold">{metric.value}</p>
                  <p className="text-sm text-muted-foreground">
                    {metric.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-7xl" />

      {/* Your Product. Real Kitchens. */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your Product. Real Kitchens.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Traditional ads interrupt. FoodFix places your brand{" "}
              <strong className="text-foreground">
                inside real cooking moments
              </strong>
              .
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {[
                "Search for recipes",
                "Read ingredients",
                "Build shopping lists",
                "Cook at home",
              ].map((moment) => (
                <Badge key={moment} variant="secondary" className="text-sm px-4 py-1.5">
                  {moment}
                </Badge>
              ))}
            </div>
            <p className="mt-8 text-lg font-medium">
              Your product appears exactly when they decide what to buy.
            </p>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-7xl" />

      {/* Three Assets */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Three Assets. Unlimited Promotions.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Brands manage three core assets inside FoodFix.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {/* Recipes */}
            <Card variant="glass-primary">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <ChefHat className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl">Recipes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Show how your product is used in real dishes. Promoted recipes
                  appear in:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Search", "Explore", "Home feed"].map((place) => (
                    <Badge key={place} variant="secondary">
                      {place}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Users discover, save, and cook them.
                </p>
              </CardContent>
            </Card>

            {/* Branded Products */}
            <Card variant="glass-primary">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl">Branded Products</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Link your products to the FoodFix ingredient graph.
                </p>
                <div className="space-y-2 rounded-lg bg-muted/50 p-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Spaghetti</span>
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                    <span className="font-medium">Barilla Spaghetti</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Olive Oil</span>
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                    <span className="font-medium">Filippo Berio</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Products appear in ingredient lists, shopping lists, and
                  grocery baskets. You influence real purchase decisions.
                </p>
              </CardContent>
            </Card>

            {/* Ads */}
            <Card variant="glass-primary">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Video className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl">Ads</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Run immersive video and banner ads across the app.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Home feed", "Explore", "Cook Now mode"].map((place) => (
                    <Badge key={place} variant="secondary">
                      {place}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Vertical video ads (9:16) and optional banners. Perfect for
                  launches and brand awareness.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-7xl" />

      {/* Cooking Journey */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Promote Across the Cooking Journey
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              FoodFix promotions reach users across four moments.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map((step, i) => (
              <Card key={step.title} variant="glass-subtle">
                <CardContent className="pt-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      {i + 1}
                    </div>
                    <step.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-7xl" />

      {/* Built for Brand Teams */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Built for Brand Teams
              </h2>
              <p className="mt-4 text-muted-foreground">
                FoodFix Brands includes a full organization workspace. Manage
                your entire brand presence in one place. Everything your
                marketing team needs to operate campaigns.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {workspaceFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] p-3 backdrop-blur-[var(--glass-blur-sm)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-7xl" />

      {/* Targeting + Analytics side by side */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Targeting */}
            <Card variant="glass">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-2xl">Precision Targeting</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Reach the people who actually cook with your products. No
                  wasted impressions.
                </p>
                <ul className="space-y-2">
                  {targetingOptions.map((option) => (
                    <li key={option} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {option}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Analytics */}
            <Card variant="glass">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-2xl">
                  Real Performance Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Track how your brand performs across the FoodFix ecosystem.
                  Export reports anytime.
                </p>
                <ul className="space-y-2">
                  {analyticsMetrics.map((metric) => (
                    <li key={metric} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {metric}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-7xl" />

      {/* Pricing */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Plans for Every Brand
            </h2>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                variant={plan.highlighted ? "glass-primary" : "glass"}
                className={plan.highlighted ? "ring-2 ring-primary/30" : ""}
              >
                <CardHeader>
                  {plan.highlighted && (
                    <Badge className="w-fit">Most Popular</Badge>
                  )}
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="flex items-baseline gap-1">
                    {plan.pricePrefix && (
                      <span className="text-sm text-muted-foreground">
                        {plan.pricePrefix}
                      </span>
                    )}
                    <span className="text-4xl font-bold">{plan.price} &euro;</span>
                    <span className="text-muted-foreground">/ month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full mt-4"
                    variant={plan.highlighted ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/login">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="mx-auto max-w-7xl" />

      {/* CTA: See FoodFix In Action */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Card variant="glass-primary" className="p-8 sm:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                See FoodFix In Action
              </h2>
              <p className="mt-4 text-muted-foreground">
                Book a demo and see how brands are reaching millions of home
                cooks.
              </p>
              <Button size="lg" className="mt-8" asChild>
                <Link href="/login">
                  Book a Demo
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Competitors Nudge */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Your Competitors Are Already Here
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Hundreds of brands are already influencing cooking decisions on
            FoodFix. The question is:
          </p>
          <p className="mt-4 text-lg font-semibold">
            Will your product be the one people cook with tonight?
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-[var(--glass-border)] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Put Your Product in Real Kitchens
          </h2>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/login">
                Book a Demo
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Contact Sales</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--glass-border)] py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="h-4 w-4" />
            <span>FoodFix Brands</span>
          </div>
          <p>&copy; {new Date().getFullYear()} FoodFix. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
