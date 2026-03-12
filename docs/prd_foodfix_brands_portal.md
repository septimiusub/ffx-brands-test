# FoodFix — Brands Portal + In‑App Brand Support (FE‑only)
**Document type:** PRD (build-ready, frontend-only)  
**Web app:** `brands.foodfix.tech`  
**Mobile app:** FoodFix iOS/Android (UI-only support for promoted placements)

---

## 1) Why we’re building this
FoodFix is expanding from “recipes + ingredients” into a **Brands capability**: organizations can manage their products/recipes inside FoodFix and run promotions that influence discovery and purchase behavior.

This PRD defines:
- A **Brands Web Portal** (dashboard, products, recipes, promotions, org management, billing)
- **Mobile app UI changes** required to *display* promoted content (no backend matchmaking/auction yet)
- A FE-only data model + mocks so you can ship quickly and later swap in real APIs.

---

## 2) Goals / non-goals

### Goals
1. Brands can authenticate with **email + password** and manage **one or more organizations**.
2. Brands can manage **Products** and **Recipes** (list, view, basic create/edit for products; recipe create can be placeholder).
3. Brands can create **Promotions** via a wizard inspired by Apple Search Ads:
   - Choose promotion type / placement
   - Select regions
   - Set budget & dates
   - Set audience & bid strategy
   - Choose creative (product/recipe/banner)
   - Review & submit
4. Brands can view **Promotion Reports** (mocked analytics).
5. Portal supports basic **Org management** (brand profile, users) and **Billing** (invoice list).
6. Mobile app displays promoted placements in:
   - Recipe ingredient list
   - Shopping list / checkout ingredient matching
   - Home feed (promoted brand recipes)
   - Banner slots (high-traffic surfaces)

### Non-goals (for this phase)
- Real backend (no persistence beyond mocks/local storage)
- Real auctions/bidding, auto-matching, billing payments, or fraud controls
- Creator workflows (separate capability)
- Any requirement to support Google/Apple auth for brands

---

## 3) Definitions & objects

### 3.1 Organization (Brand)
An organization represents a brand entity:
- Has products, recipes, promotions, invoices, users
- **At least one user is an ADMIN** (assigned by FoodFix staff via internal admin process)

### 3.2 Brand user
A user that can sign in with email/password.
- May belong to multiple organizations
- Per organization, has a role: `admin | manager | analyst`

### 3.3 Product
A brand-owned item promoted or referenced in recipes:
- `name`, `brandName`, `image`, `description`
- Links to FoodFix ingredients via mapping:
  - `linkedIngredientIds[]` (FoodFix ingredient entities)

### 3.4 Recipe
A FoodFix recipe owned by the brand (or associated with it).
- For now: list + view; “Create” is a placeholder page.

### 3.5 Promotion (Campaign)
A time-bounded paid (or test) initiative.
- Has a type (placement), targeting, budget, schedule, creative, and status.

Promotion status:
- `draft` → `submitted` → (`active` | `rejected`) → (`paused` | `completed`) → `archived`
- `cancelled` optional

### 3.6 Ad group
A targeting + bidding unit inside a promotion (mirrors Apple Search Ads mental model).
- For now: 1 promotion = 1 ad group (keep UI flexible to expand later).

---

## 4) Personas & permissions

### 4.1 Admin
- Full access: products, recipes, promotions, users, org profile, billing
- Can add/remove users

### 4.2 Manager
- Products, recipes, promotions, reports
- Cannot manage users or billing

### 4.3 Analyst
- View-only: dashboard, products, recipes, promotions, reports
- No create/edit

---

## 5) Information architecture (portal)

### Global layout
- Left nav: Dashboard, Products, Recipes, Promote, Organization, Billing
- Top bar:
  - Organization switcher (dropdown)
  - User menu (profile, sign out)
  - Global search (optional, phase 2)

### Routes (suggested)
- `/login`
- `/org` (org select + access status)
- `/dashboard`
- `/products` | `/products/new` | `/products/:id`
- `/recipes` | `/recipes/new` (placeholder) | `/recipes/:id`
- `/promote` (promotions list)
- `/promote/new` (wizard)
- `/promote/:id` (details + reports)
- `/org/settings` (brand profile)
- `/org/users` (user management)
- `/billing/invoices`

---

## 6) Core flows

### 6.1 Auth → org access gate
**Entry:** user lands on portal; if not authenticated → `/login`

1) Login (email/password)
2) Fetch (mock) user memberships
3) If **0 memberships** → show “No organizations” screen:
   - “You don’t currently have access”
   - “Contact FoodFix support”
4) If **>=1 membership**:
   - If last-used org exists → attempt access
   - Else → show org picker

**Access denied state (per org):**
- If membership is `pending` or `blocked`, show:
  - Org name + status chip
  - “You can’t access this organization”
  - CTA: “Request access” (mock), “Switch org”

### 6.2 Switch organization
- Organization switcher always visible after sign-in
- Switching org updates:
  - data scope (products/recipes/promotions)
  - URL stays, but content reloads in new org context
- If user doesn’t have access to chosen org → redirect to `/org` with access message

### 6.3 Product management
**Products list**
- Table/cards with: image, name, status (active/draft), linked ingredients count, last updated
- Actions: View, Edit, Duplicate, Archive (phase 2)

**Create / edit product**
Fields (MVP):
- Product Name (required)
- Brand Name (default from org, editable)
- Image upload (MVP: URL input OR upload to local preview)
- Description (textarea)
- Linked FoodFix Ingredients (multi-select)
  - Search field + results list
  - Selected chips
Validation:
- name required
- image required (optional if you want)

**Product details**
- Summary header
- Tabs:
  - Overview
  - Linked ingredients
  - Promotions using this product (read-only list)

### 6.4 Recipe management
**Recipes list**
- List + filters: All / Promoted / Draft (optional)
- Card shows: thumbnail, title, short description, last updated
- Actions: View, Share link, Start promotion

**Recipe view**
- Display recipe content (mocked)
- CTA: “Start promotion” (deep-links into promotion wizard with pre-filled creative = recipe)

**Create recipe**
- Placeholder “Coming soon” + explanation of future flow
- Optional: create a blank recipe object in FE store

### 6.5 Promotions (Promote page)
Promotions are the heart of the portal.

#### 6.5.1 Promotions list (cards)
Sections or filters:
- Active
- Draft
- Completed
- Archived
- Rejected

Each card:
- Promotion name
- Type badge (Ingredient List / Shopping Match / Home Feed / Banner)
- Status
- Date range
- Budget
- Primary creative (product/recipe/banner)
- Quick actions: View, Duplicate, Pause/Resume (mock), Archive

#### 6.5.2 Create promotion wizard (Apple Ads-inspired)
Single page with “stepper” UI or 3-step flow (recommended):

**Step 1 — Campaign settings**
- Choose promotion type (placement):
  1) Promote products in Recipe > Ingredients list
  2) Promote products in Shopping List / Checkout matching
  3) Promote brand recipes in Home feed
  4) Banner ads (title + CTA + square image + link)
- Countries / regions (multi-select)
- Campaign name
- Daily budget (number + currency)
- Start date + optional end date
- Notes:
  - Provide tooltip for daily budget (mirrors Apple UI)
  - Show “total days in campaign” if end date is set

**Step 2 — Ad group settings**
- Ad group name
- Bid strategy (MVP):
  - Max CPT bid (cost per tap) — numeric
  - Tooltip describing that actual cost may vary (mirrors Apple UI)
- Audience:
  - Reach all eligible users (default)
  - Choose specific audiences (expandable sections):
    - Devices (iOS/Android)
    - Customer types (new vs returning)
    - Demographics (age ranges, gender) — optional for later
    - Locations (city-level) — optional for later
  *For FE-only, these are configuration fields only.*

**Step 3 — Creative**
Depends on promotion type:
- **Ingredient list promo** → choose 1+ products to promote + optional “why this product” copy
- **Shopping match promo** → choose 1+ products + matching rules (mock UI):
  - Match to ingredient categories OR specific ingredient IDs
  - Priority weight slider (to simulate “influence”)
- **Home feed promo** → choose 1+ recipes (brand recipes)
- **Banner** → input fields:
  - Banner title
  - CTA title
  - Square image (upload/URL)
  - Link URL (deep link or https)
  - Optional subtitle

**Review & submit**
- Summary card (like Apple “Campaign Settings” overview)
- Validation checklist
- Submit button:
  - Changes status `draft → submitted`
  - For FE-only, you can auto-activate after 5 seconds OR keep as submitted
- Rejection simulation (optional):
  - Button “Simulate rejection” for QA

#### 6.5.3 Promotion details
- Header: name, status, type, date range, budget
- Tabs:
  - Overview (settings summary)
  - Creative
  - Targeting & bid
  - Reports
  - Change log (optional, FE-only)

#### 6.5.4 Promotion reports (mock)
Charts/cards:
- Impressions
- Taps/clicks
- CTR
- Conversions proxy (e.g., “Added to shopping list”, “Checkout starts”, “Recipe opens”)
- Spend vs budget (simulated)

Include:
- Date range selector
- CSV export (FE-only: download generated CSV)

---

## 7) Organization management

### 7.1 Brand profile (/org/settings)
View + edit:
- Brand name
- Brand description
- Brand logo
- Website / contact email
- Default countries (optional)

### 7.2 Users (/org/users)
List users:
- Name, email, role, status
Actions:
- Add user (email + role)
- Remove user
- Change role (admin only)
Constraints:
- At least one admin must remain

*Note:* Because “ADMIN is set by FoodFix staff” is your real-world rule, you can model:
- “Promote to admin” disabled, with helper text “Contact FoodFix support to assign admins.”

---

## 8) Billing

### 8.1 Invoices (/billing/invoices)
List view:
- Invoice ID
- Period
- Amount
- Status (paid/unpaid)
- Download PDF (FE-only placeholder)

For now:
- Seed 3-5 mock invoices per org

---

## 9) Mobile app changes (UI-only)
Even without backend, the mobile app should be able to **render** promotions fed from a local mock “promotion engine”.

### 9.1 Surfaces & placement rules
1) **Recipe → Ingredients list**
- For each ingredient row, optionally show a “Sponsored product suggestion” slot beneath it:
  - Product image, name, price (optional), “Sponsored” label
  - CTA: “Add to shopping list” or “View product”
- Display at most 1 sponsored product per ingredient; cap N per recipe (e.g., max 3).

2) **Shopping list / Checkout matching**
- When user sees a generic ingredient (e.g., “tomato paste”), show a “Preferred brand product” as the default match:
  - The user can change it (important for trust)
  - “Sponsored” label next to the suggested product

3) **Home feed**
- Insert “Promoted brand recipe” cards into the feed:
  - Looks like normal recipe card but with “Sponsored” tag
  - Tap opens recipe

4) **Banner slots**
- Small banner component (title, CTA, square image, link)
- Place in 2–3 high traffic spots (examples):
  - Home feed top after first scroll
  - Recipe page below hero
  - Shopping list header

### 9.2 Trust & disclosure requirements (MVP)
- Every paid placement must be labeled “Sponsored”.
- Provide “Why am I seeing this?” on banner + promoted cards (modal with short copy).
- Provide “Hide this ad” (FE-only toggles local state).

### 9.3 Promo engine (FE-only)
Implement a simple local store:
- `promotions[]` with active date filtering
- `getPromotedProductForIngredient(ingredientId)`
- `getBannersForSurface(surfaceKey)`
- `injectPromotedRecipesIntoFeed(feedItems)`

Later this becomes API-driven.

---

## 10) Frontend-only data model (Typescript)

### 10.1 Core types
```ts
export type Role = "admin" | "manager" | "analyst";
export type MembershipStatus = "active" | "pending" | "blocked";

export type User = {
  id: string;
  email: string;
  name?: string;
  memberships: Array<{
    orgId: string;
    role: Role;
    status: MembershipStatus;
  }>;
};

export type Organization = {
  id: string;
  name: string;
  description?: string;
  logoUrl?: string;
  websiteUrl?: string;
  contactEmail?: string;
  defaultCountries?: string[];
};

export type Product = {
  id: string;
  orgId: string;
  name: string;
  brandName: string;
  imageUrl?: string;
  description?: string;
  linkedIngredientIds: string[];
  status: "active" | "draft" | "archived";
  updatedAt: string;
};

export type Recipe = {
  id: string;
  orgId: string;
  title: string;
  imageUrl?: string;
  description?: string;
  // for now store as markdown or JSON
  content?: any;
  updatedAt: string;
};

export type PromotionType =
  | "ingredient_list_product"
  | "shopping_match_product"
  | "home_feed_recipe"
  | "banner";

export type PromotionStatus =
  | "draft"
  | "submitted"
  | "active"
  | "paused"
  | "rejected"
  | "completed"
  | "archived";

export type Promotion = {
  id: string;
  orgId: string;
  name: string;
  type: PromotionType;
  status: PromotionStatus;

  countries: string[];
  dailyBudget: number;
  currency: "EUR" | "RON" | "USD";
  startDate: string; // ISO date
  endDate?: string;  // ISO date

  adGroup: {
    name: string;
    maxCptBid?: number;
    audienceMode: "all" | "specific";
    audience?: {
      devices?: Array<"ios" | "android">;
      customerTypes?: Array<"new" | "returning">;
      // add later: demographics, locations
    };
  };

  creative:
    | { kind: "products"; productIds: string[]; copy?: string }
    | { kind: "recipes"; recipeIds: string[]; copy?: string }
    | { kind: "banner"; title: string; cta: string; imageUrl: string; linkUrl: string; subtitle?: string };

  // simulated reporting (FE-only)
  metrics?: {
    impressions: number;
    taps: number;
    conversions: number;
    spend: number;
    byDay?: Array<{ date: string; impressions: number; taps: number; spend: number }>;
  };

  createdAt: string;
  updatedAt: string;
};
```

### 10.2 Mock data storage strategy
Pick one:
- **Option A (fastest):** Local JSON seed + in-memory store
- **Option B (better UX):** Persist to `localStorage` (web) + async storage (mobile)
- **Option C:** Mock API layer (MSW) to simulate future endpoints

Recommended: **B + MSW** so you can keep UI realistic.

---

## 11) UX requirements & edge cases

### General
- Loading states for every list/detail view
- Empty states with clear CTAs
- Error states: login failure, no access, network (simulated), validation

### Promotions
- End date optional; if missing, show “Runs continuously”
- Budget tooltips + helper copy
- Max CPT bid required for Home feed & Banner promotions; optional for ingredient/shopping promos (configurable)
- Validation messages are inline, never in alerts

### Permissions
- Hide/disable actions based on role
- Always show “read-only” state clearly for analysts

---

## 12) Analytics events (portal + mobile)
Even FE-only, implement event instrumentation hooks so you can wire into entity["company","Mixpanel","product analytics"] later.

Portal events (examples):
- `brands_login_success`
- `brands_org_switch`
- `brands_product_created`
- `brands_product_link_ingredient_added`
- `brands_promotion_created`
- `brands_promotion_submitted`
- `brands_report_viewed`

Mobile events (examples):
- `promo_impression` (surfaceKey, promotionId)
- `promo_tap` (surfaceKey, promotionId)
- `promo_hide`

---

## 13) Tech notes (recommended)
Portal:
- Next.js + App Router
- Auth UI as FE-only mock (swap later for entity["company","Supabase","backend platform"] Auth or custom)
- Component library: shadcn/ui + Tailwind
- Form: react-hook-form + zod validation
- Tables: TanStack Table
- Charts: Recharts

Mobile:
- React Native + Expo (existing)
- Shared promo engine package (optional monorepo)

---

## 14) MVP milestone checklist
1. Portal skeleton + routing + org switcher
2. Login + org access gate (mock)
3. Dashboard (mock KPI cards)
4. Products CRUD (FE persistence)
5. Recipes list + view + “Create placeholder”
6. Promotions list
7. Promotion create wizard (3 steps) + detail page
8. Reports page with mock charts + CSV export
9. Org settings + users
10. Billing invoices list
11. Mobile app: promoted placements UI + local promo engine

---

## 15) Open questions (you can decide now, but not blockers)
1. Pricing model: CPT vs CPM vs “per substitution” for shopping match
2. Promotion review policy: what triggers “rejected” and what guidance is shown?
3. Ingredient linking source: do we expose *all* FoodFix ingredients or only a curated list?
4. Banner surfaces: exact slots and caps per session
5. Whether brands can create recipes or only “claim” existing FoodFix recipes

