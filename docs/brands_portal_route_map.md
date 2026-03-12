# FoodFix Brands Portal — Route Map + Component Tree (FE-only)

This is designed for **Next.js App Router** (`app/`) with **shadcn/ui + Tailwind**.
All pages assume an `OrgProvider` context and a global `AppShell` layout.

---

## 1) Routes (App Router)

### Public
- `app/(public)/login/page.tsx`
  - Login form (email/password)
  - On success → `/org`

### Authenticated (wrapped in `app/(authed)/layout.tsx`)
- `app/(authed)/org/page.tsx`
  - Org picker + access gate
- `app/(authed)/dashboard/page.tsx`
- `app/(authed)/products/page.tsx`
- `app/(authed)/products/new/page.tsx`
- `app/(authed)/products/[productId]/page.tsx`
- `app/(authed)/recipes/page.tsx`
- `app/(authed)/recipes/new/page.tsx` *(placeholder)*
- `app/(authed)/recipes/[recipeId]/page.tsx`
- `app/(authed)/promote/page.tsx` *(promotions list)*
- `app/(authed)/promote/new/page.tsx` *(wizard)*
- `app/(authed)/promote/[promotionId]/page.tsx` *(details + reports)*
- `app/(authed)/org/settings/page.tsx`
- `app/(authed)/org/users/page.tsx`
- `app/(authed)/billing/invoices/page.tsx`

### Optional (Phase 2)
- `app/(authed)/search/page.tsx`
- `app/(authed)/activity/page.tsx` *(change log)*

---

## 2) Layout structure

### `app/(authed)/layout.tsx`
- `<AuthGate>` (FE-only auth check)
- `<OrgGate>` (org selection + access)
- `<AppShell>`
  - `<SidebarNav>`
  - `<TopBar>` (org switcher, user menu)
  - `<Main>` slot

### `components/layout/AppShell.tsx`
- Props: `children`
- Renders: sidebar + topbar + content container

---

## 3) Shared providers & state

### `providers/AuthProvider.tsx`
- Stores `currentUser` (mock) + `signIn`, `signOut`
- Persists session in `localStorage` (key: `ffx_brands_session`)

### `providers/OrgProvider.tsx`
- Stores `activeOrgId`
- Exposes `switchOrg(orgId)`
- Persists `activeOrgId` in `localStorage` (key: `ffx_brands_active_org`)

### `data/store.ts`
- FE-only repository + query helpers (or MSW API abstraction)
- Methods:
  - `listProducts(orgId)`
  - `getProduct(orgId, productId)`
  - `upsertProduct(product)`
  - `listRecipes(orgId)`
  - `listPromotions(orgId)`
  - `upsertPromotion(promotion)`
  - `listInvoices(orgId)`

### Recommended file layout (suggested)
```
src/
  app/
    (public)/login/page.tsx
    (authed)/layout.tsx
    (authed)/org/page.tsx
    (authed)/dashboard/page.tsx
    (authed)/products/...
    (authed)/recipes/...
    (authed)/promote/...
    (authed)/billing/...
  components/
    layout/
    dashboard/
    products/
    recipes/
    promote/
    org/
    billing/
    ui/   (shadcn)
  providers/
  data/
    seed.json
    repository.ts
  lib/
    zodSchemas.ts
    format.ts
```

---

## 4) Page-by-page component tree

### 4.1 Login
**`/login`**
- `<AuthCard>`
  - `<LogoLockup>`
  - `<LoginForm>`
    - Email input
    - Password input
    - Submit button
    - Error state

### 4.2 Org gate
**`/org`**
- `<OrgGatePage>`
  - `<OrgList>` (cards)
    - Org name + logo
    - Membership status badge
    - CTA: “Open” / “Request access” / “Switch”
  - Empty state: “No organizations”

### 4.3 Dashboard
**`/dashboard`**
- `<DashboardPage>`
  - `<KpiGrid>`
    - `<KpiCard>` x 6–8 (downloads, CTR, spend, top product, top recipe, etc.)
  - `<ChartsRow>`
    - `<LineChartCard>` (impressions/taps)
    - `<BarChartCard>` (top promoted items)
  - `<RecentActivity>` (optional)

### 4.4 Products
**`/products`**
- `<ProductsPage>`
  - `<PageHeader>` (title + “Add product” CTA)
  - `<FiltersRow>` (status, search)
  - `<ProductsTable>`
    - columns: image, name, status, linked ingredients count, updated, actions
    - `<RowActionsMenu>` (view/edit/duplicate)

**`/products/new` + `/products/[id]`**
- `<ProductEditorPage>`
  - `<ProductHeader>` (name + status)
  - `<ProductForm>`
    - Name
    - Brand name
    - Image (URL or upload stub)
    - Description
    - `<IngredientLinker>`
      - `<IngredientSearch>`
      - `<IngredientResults>`
      - `<SelectedIngredientChips>`
  - `<SaveBar>` (save/cancel)

### 4.5 Recipes
**`/recipes`**
- `<RecipesPage>`
  - `<PageHeader>` (title + “Create recipe” CTA)
  - `<RecipesGrid>` (cards)
    - `<RecipeCard>`
      - “Start promotion” CTA

**`/recipes/new`**
- `<PlaceholderPage>` “Recipe builder coming soon”

**`/recipes/[id]`**
- `<RecipeDetailPage>`
  - `<RecipeHero>`
  - `<RecipeMeta>`
  - `<RecipeContent>` (mock)
  - `<StartPromotionButton>` (prefills wizard)

### 4.6 Promote
**`/promote`**
- `<PromotionsPage>`
  - `<PageHeader>` (title + “Create promotion”)
  - `<PromotionStatusTabs>` (active/draft/completed/etc.)
  - `<PromotionCardsGrid>`
    - `<PromotionCard>` with quick actions

**`/promote/new`**
- `<CreatePromotionWizard>` (Stepper)
  - `<WizardStepCampaignSettings>`
  - `<WizardStepAdGroup>`
  - `<WizardStepCreative>`
  - `<WizardStepReviewSubmit>`

**`/promote/[id]`**
- `<PromotionDetailPage>`
  - `<PromotionHeader>`
  - `<Tabs>`
    - Overview
    - Creative
    - Targeting & bid
    - Reports
  - `<ReportsPanel>`
    - `<DateRangePicker>`
    - `<MetricsCards>`
    - `<SpendChart>`
    - `<ExportCsvButton>`

### 4.7 Organization management
**`/org/settings`**
- `<OrgSettingsPage>`
  - `<OrgProfileForm>` (name, description, logo, website, contact)

**`/org/users`**
- `<OrgUsersPage>`
  - `<UsersTable>`
  - `<AddUserDialog>`
  - `<RoleBadge>`
  - Admin guard: cannot remove last admin

### 4.8 Billing
**`/billing/invoices`**
- `<InvoicesPage>`
  - `<InvoicesTable>`
  - `<InvoiceRow>` (download placeholder)

---

## 5) Key reusable UI components

- `<EmptyState>` (icon, title, description, CTA)
- `<StatusBadge>` (promotion/product statuses)
- `<MoneyInput>` (currency + numeric)
- `<CountryMultiSelect>`
- `<DateRangeField>`
- `<TooltipInfo>` (ⓘ tooltips like Apple Ads)
- `<WizardStepper>`
- `<DisclosureLabel>` (“Sponsored”)

---

## 6) Minimal “mobile promo rendering” component list
(These are for the FoodFix mobile app.)

- `<SponsoredTag>`
- `<PromotedProductInlineCard>` (ingredient list)
- `<PromotedProductMatchRow>` (checkout match)
- `<PromotedRecipeCard>` (home feed insert)
- `<PromoBanner>` (title, CTA, square image)

