# DORA — Specialty Coffee E-commerce
## Product Requirements & Frontend System Design
**Document status:** Initial baseline / Frontend-first  
**Version:** 1.0  
**Date:** 1 January 2027

---

## 1. Product Overview

DORA is a specialty coffee e-commerce platform for a coffee shop. The customer-facing experience is inspired by the supplied DORA reference screenshot: a premium Arabic-first storefront using deep navy blue, warm off-white surfaces, coffee photography, editorial promotional banners, and organic wave transitions.

The project will be developed in two stages:

1. **Frontend-first:** build and validate the complete customer storefront and a separate admin interface using realistic mock data.
2. **Backend integration:** after the developer has completed the NestJS learning phase, implement a NestJS + TypeScript API and PostgreSQL database, then replace mock services with API-backed services.

The frontend must be designed around stable domain types and service boundaries so that backend integration does not require rewriting page components.

### Product goals
- Deliver a polished, realistic specialty coffee shopping experience.
- Reproduce the visual identity and major homepage composition of the supplied reference.
- Support browsing, searching, filtering, product variants, wishlist, cart, and cash-on-delivery checkout.
- Provide a separate admin interface for product and order management.
- Keep the architecture understandable and maintainable for a solo developer.
- Prepare the frontend for a future NestJS REST API.

### Out of scope for the initial frontend
- Real payment gateway integration.
- Real shipping-provider integration or live shipping quotations.
- Real email/SMS notifications.
- Production authentication and authorization.
- Real inventory reservation or transactional order processing.
- Advanced promotions, coupons, loyalty points, subscriptions, and multi-vendor functionality.

---

## 2. Target Users & Roles

### Guest
- Browse the homepage, categories, and product catalog.
- Search, filter, sort, and view product details.
- Maintain a locally persisted cart and wishlist.
- Register or log in.
- Proceed through the checkout UI. The initial implementation may require login before placing an order; the final authentication policy should be confirmed before backend implementation.

### Registered Customer
- All guest shopping capabilities.
- Access account-related pages.
- Review their orders when the order-history UI is implemented.
- Keep wishlist and cart state associated with the customer in the future backend.

### Admin
- Access the separate `/admin` area.
- View dashboard overview and recent orders.
- Create, edit, and delete products.
- View order details and update order statuses.
- In the frontend phase, admin data and actions are mock-only. No real security boundary exists until backend authorization is implemented.

---

## 3. Functional Requirements

Priority definitions:
- **P0:** required for the first usable frontend release.
- **P1:** important enhancement, can follow the core flow.
- **P2:** future enhancement.

### 3.1 Homepage — P0
The homepage should follow the supplied reference's section order and visual language:
1. Header and navigation.
2. Hero banner with brand mark, headline, product imagery, and primary shopping CTA.
3. Category shortcuts: coffee beans/crops, brewing equipment, and coffee boxes/bundles.
4. Latest products carousel or product row.
5. Coffee promotional banner.
6. Coffee products section.
7. Brewing equipment promotional banner.
8. Brewing equipment section.
9. Additional promotional/editorial banner.
10. Customer testimonials.
11. Footer with contact details, navigation links, social links, and payment/delivery information.

Homepage requirements:
- Header links navigate to the correct routes.
- Product cards link to product details.
- Add-to-cart and wishlist actions work.
- Sections adapt to desktop, tablet, and mobile.
- Promotional imagery must be supplied brand assets or carefully selected real product photography, not arbitrary generated packaging.

### 3.2 Authentication — P0 UI / later API
**Register form**
- Full name.
- Email.
- Password.
- Confirm password.
- Client-side validation and clear field-level error messages.

**Login form**
- Email.
- Password.
- Password visibility toggle.
- Remember-me UI only if its behavior is defined.
- Link to registration.
- Forgot-password link may be visual-only in the initial scope.

Requirements:
- Use React Hook Form with Zod validation.
- Include loading, success, and error states.
- Do not store plaintext passwords.
- Do not pretend that mock authentication is production security.
- Backend authentication, session/token strategy, password hashing, and authorization will be designed when the NestJS backend starts.

### 3.3 Product Catalog — P0
- Display products in a responsive grid.
- Search by product name and, where available, description.
- Filter by category.
- Filter by product type (coffee / equipment / box or bundle).
- Filter by price range.
- Filter by availability.
- Sort by newest, price ascending, price descending, and popularity (popularity can be mocked initially).
- Clear all filters.
- Support pagination or a load-more interaction.
- Show a useful empty state when no products match.
- Keep filter state coherent when multiple filters are active.

### 3.4 Product Details — P0
- Product image gallery with main image and thumbnails.
- Product name, price, description, category, and availability.
- Variant selection when applicable.
- Coffee-specific options may include package weight and grind type.
- Quantity selector with a minimum of one.
- Add to cart.
- Add/remove from wishlist.
- Related products.
- Clear feedback after cart or wishlist actions.

**Variant rule:** price and stock belong to a purchasable variant when options affect price or availability. A product without variants can use a default variant or a simple purchasable product model. Do not model weight/grind choices as decorative UI-only controls.

### 3.5 Wishlist — P0
- Add/remove any product from wishlist.
- Wishlist page with saved product cards.
- Add a wishlist item to cart.
- Remove individual items.
- Empty state with a link back to shopping.
- Persist wishlist locally during the frontend-only stage.
- Keep the data model ready for future user-associated server persistence.

### 3.6 Cart — P0
- Add a selected product variant to cart.
- Increase/decrease quantity.
- Prevent quantity below one.
- Remove an item.
- Display selected variant options.
- Calculate subtotal from unit price × quantity.
- Display shipping fee and grand total in the checkout summary.
- Persist cart through refresh using local storage.
- Handle empty cart state.
- Avoid duplicate cart lines for the same product + variant; merge quantities instead.

### 3.7 Checkout — P0
Initial payment method: **Cash on Delivery (COD) only**.

Customer form fields:
- Full name (required).
- Phone number (required).
- Email (required or optional depending on final business policy; initial UI should mark the decision clearly).
- City (required).
- Area / district (required).
- Full address (required).
- Additional notes (optional).

Checkout summary:
- Product lines and selected variants.
- Quantities.
- Subtotal.
- Shipping fee (mock configurable value; do not hardcode the fee in multiple components).
- Grand total.
- COD payment method indicator.
- Place order action.

Validation and behavior:
- Validate all required fields.
- Disable or guard repeated submission while submitting.
- Show inline errors and a submitting state.
- On successful mock submission, create a mock order number and navigate to an order-success page.
- Clear the cart only after successful order creation.
- Do not represent a mock order as a real order.
- In the future backend, the server must recalculate prices, shipping, and totals and validate stock. Never trust client-submitted totals.

### 3.8 Order Success — P0
- Confirmation message.
- Mock order number.
- Order summary or concise order details.
- Continue shopping CTA.
- Clear indication that the order was submitted with cash on delivery.

### 3.9 Customer Account & Orders — P1
- Account overview.
- Customer profile details.
- My orders list.
- Order details and status timeline.
- These can be deferred if the core shopping flow is not yet complete.

### 3.10 Admin Dashboard — P1 frontend scope
Separate route group and layout under `/admin`.

**Overview**
- Summary cards (total orders, pending orders, products, and mock sales value).
- Recent orders table.
- Quick links to products and orders.

**Product management**
- Product list with search and category filtering.
- Add product form.
- Edit product form.
- Delete confirmation dialog.
- Product fields: name, slug, description, category, images, active/availability status, and variants.
- Variant fields where applicable: SKU, weight, grind type, price, and stock.

**Order management**
- Orders list with search/filter by status.
- Order details: customer, address, items, totals, payment method, and date.
- Update status using the defined status set.

Suggested statuses:
`pending`, `confirmed`, `processing`, `shipped`, `delivered`, `cancelled`.

Admin UI is mock-only during frontend development. Admin route visibility is not security. Real role checks and authorization must be enforced by the future backend.

---

## 4. Core User Flows

### Shopping flow
Home → Products/category → Product details → Select variant → Add to cart → Cart → Checkout → Order success.

### Wishlist flow
Any product card or product details → Toggle wishlist → Wishlist page → Add to cart or remove.

### Authentication flow
Register or Login → Client-side validation → Mock success state for frontend phase → Future API-backed authentication.

### Admin flow
Admin overview → Products → Add/Edit/Delete product; or Orders → Order details → Update status.

---

## 5. Domain Model & Frontend Data Contracts

The frontend should use explicit TypeScript domain types. Suggested initial entities:

### Product
- `id`
- `slug`
- `name`
- `shortDescription`
- `description`
- `categoryId`
- `category`
- `type`
- `images`
- `isActive`
- `isFeatured`
- `createdAt`
- `variants`

### ProductVariant
- `id`
- `productId`
- `sku`
- `label`
- `weight` (optional)
- `grindType` (optional)
- `price`
- `compareAtPrice` (optional)
- `stock`
- `isAvailable`

### Category
- `id`
- `name`
- `slug`
- `description` (optional)
- `image` (optional)
- `type`

### CartItem
- `productId`
- `variantId`
- `productSnapshot` (minimum display information)
- `quantity`
- `unitPriceSnapshot`

### WishlistItem
- `productId`
- `productSnapshot` (or resolve current product from product repository)

### Order
- `id`
- `orderNumber`
- `customer`
- `shippingAddress`
- `items`
- `subtotal`
- `shippingFee`
- `total`
- `paymentMethod` (`cash_on_delivery`)
- `status`
- `createdAt`

### Customer
- `id`
- `fullName`
- `email`
- `phone` (optional until policy is confirmed)

### Important data rules
- Use stable IDs, not array indexes, for entity identity.
- Use numeric values for money in the chosen smallest currency unit or a clearly defined decimal strategy. Avoid floating-point arithmetic for authoritative backend totals.
- Store selected variant IDs in cart/order items.
- Preserve an order-time product name, variant label, and unit price snapshot so historical orders remain readable if a product changes later.
- The backend will be authoritative for price, stock, shipping, and order totals.

---

## 6. Design System

The supplied screenshot is the primary visual reference. The intent is to preserve its brand identity rather than replace it with a generic AI storefront.

### 6.1 Color tokens
Initial visual estimates; verify and refine against the source screenshot during implementation.

| Token | Initial value | Usage |
|---|---|---|
| `--color-navy` | `#0B3046` | Primary dark sections, header/footer |
| `--color-navy-soft` | `#173F52` | Secondary dark surfaces |
| `--color-background` | `#FFF9F8` | Main warm off-white background |
| `--color-surface` | `#FFFFFF` | Product cards and forms |
| `--color-coffee-beige` | `#C4AD91` | Neutral coffee accent |
| `--color-gold` | `#D9B66F` | Small accent/highlights |
| `--color-text` | `#102E40` | Main text on light surfaces |
| `--color-text-inverse` | `#FFF9F8` | Text on navy surfaces |
| `--color-border` | `#D8D0CA` | Subtle borders |

Semantic colors should be restrained and used only for status feedback:
- Success: `#27845D`
- Warning: `#C58A36`
- Error: `#C34F4F`

### 6.2 Typography
- Arabic: Alexandria or Tajawal; choose one primary family and use consistent weights.
- Latin: Inter.
- Establish tokens for display, heading, body, label, caption, and button text.
- Avoid mixing too many font families or weights.

### 6.3 Layout & visual rules
- Arabic-first, RTL-first layout.
- Premium editorial composition with alternating navy and warm off-white sections.
- Large, authentic coffee product photography.
- Organic wave separators only where they support the reference composition.
- Product cards: white surface, restrained border, modest radius, minimal shadow.
- Buttons should be clear and elegant, not oversized pills by default.
- Consistent spacing scale and content max-width.
- Clear hierarchy and generous but intentional whitespace.
- Mobile layouts must be deliberately composed, not merely compressed desktop layouts.
- Use consistent image aspect ratios and object positioning.
- Avoid gradients, glassmorphism, excessive rounded surfaces, random accent colors, generic dashboard styling, and decorative elements without purpose.

### 6.4 Responsive breakpoints
Follow the breakpoints already configured in the project if present. Otherwise use Tailwind defaults as the initial baseline:
- Mobile: below `sm`.
- Tablet: `sm` to below `lg`.
- Desktop: `lg` and above.

---

## 7. Shared Component Inventory

Use shared components for genuinely reusable behavior and presentation. Do not over-generalize one-off page sections.

### Layout
- `AppHeader`
- `DesktopNavigation`
- `MobileNavigation` / `MobileMenu`
- `AppFooter`
- `PageContainer`
- `SectionContainer`
- `SectionHeading`
- `Breadcrumbs`

### Product
- `ProductCard`
- `ProductGrid`
- `ProductGallery`
- `ProductPrice`
- `ProductBadge`
- `ProductVariantSelector`
- `QuantitySelector`
- `WishlistButton`
- `ProductSearch`
- `ProductFilters`
- `ProductSort`
- `ProductPagination`

### Cart & checkout
- `CartItem`
- `CartSummary`
- `CartDrawer` (only if it improves the chosen UX)
- `CheckoutForm`
- `OrderSummary`
- `OrderStatusBadge`
- `EmptyCart`

### Feedback & states
- `EmptyState`
- `ErrorState`
- `LoadingSkeleton`
- `FormField`
- `ConfirmDialog`
- `Toast` / notification integration

### Admin
- `AdminSidebar`
- `AdminHeader`
- `AdminStatCard`
- `AdminDataTable`
- `ProductForm`
- `OrderStatusSelector`

Use shadcn/ui primitives where they fit, but customize their styling to the DORA design system.

---

## 8. Frontend Technology Stack

Required stack:
- Next.js 16 (App Router).
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- React Hook Form.
- Zod for schema validation.
- Axios for HTTP communication when API integration is introduced.
- Zustand for cart and wishlist state where appropriate.
- Lucide React for icons.

Notes:
- Confirm exact installed versions and scripts from `package.json` before making assumptions.
- Do not add a dependency if an existing project dependency already provides the required capability.
- Axios can be introduced early behind a centralized API client, but mock repositories/services should remain usable without a live backend.
- Use server and client components intentionally. Only add `"use client"` where interactivity or client-only APIs require it.
- Use `next/image` for optimized images when compatible with the source and configured remote domains.
- Keep secrets out of client-side environment variables.

---

## 9. Frontend Folder Architecture

Use a feature-based modular structure. Each feature lives under `src/modules/<feature>/` and owns its page-specific components, services, types, and hooks.

Suggested structure:

```text
src/
├── app/
│   ├── (store)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── products/
│   │   ├── categories/
│   │   ├── wishlist/
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── orders/
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── login/
│   │   └── register/
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── products/
│   │   └── orders/
│   ├── globals.css
│   └── layout.tsx
│
├── modules/
│   ├── home/
│   │   ├── components/
│   │   │   ├── atoms/
│   │   │   ├── molecules/
│   │   │   └── organisms/
│   │   ├── services/
│   │   ├── types/
│   │   └── hooks/
│   ├── products/
│   │   ├── components/
│   │   │   ├── atoms/
│   │   │   ├── molecules/
│   │   │   └── organisms/
│   │   ├── services/
│   │   ├── types/
│   │   └── hooks/
│   ├── categories/
│   ├── auth/
│   ├── wishlist/
│   ├── cart/
│   ├── checkout/
│   ├── orders/
│   └── admin/
│
├── shared/
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives
│   │   ├── atoms/
│   │   ├── molecules/
│   │   └── organisms/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   │   ├── api/
│   │   └── storage/
│   ├── types/
│   ├── constants/
│   └── utils/
│
└── public/
    ├── images/
    ├── icons/
    └── fonts/
```

Feature directories should follow the same internal convention when the feature needs those layers. Do not create empty folders solely to match the diagram.

### Atomic Design guidance
- **Atoms:** small indivisible UI elements owned by a feature, such as a product rating label or price text.
- **Molecules:** combinations of atoms with one focused purpose, such as a product price row or search control.
- **Organisms:** larger feature sections, such as product cards, filter panels, product galleries, or homepage sections.
- Place cross-feature reusable primitives in `shared/components`. Keep feature-specific components inside their owning module.
- shadcn primitives belong in `shared/components/ui`; do not duplicate them inside each module.

### Import boundaries
- `app/` composes routes and layouts; it should not become the home for business logic.
- A feature may import from `shared/` and its own module.
- Avoid importing internal files from another module. If cross-feature reuse is necessary, promote a stable abstraction to `shared/` or expose a deliberate public entry point.
- Avoid circular dependencies.
- Keep service and data access out of presentational components.

---

## 10. State, Forms, and Data Access

### State ownership
- Cart and wishlist: Zustand stores with local persistence for the frontend-only stage.
- Product listing filters: URL search parameters where practical, so views can be shared and browser navigation works.
- Form state: React Hook Form.
- Validation: Zod schemas.
- Server/API state: introduce a query/cache library only if the project needs it; do not add one by default without a reason.

### Services
- Components call feature hooks or feature services, not Axios directly.
- Centralize Axios configuration in `shared/services/api` when API integration is added.
- Keep mock data access behind the same service interface that will later call the API.
- Do not mix mock and live API behavior inside UI components.
- Define clear loading, empty, success, and error states.

Suggested service names:
- `products.service.ts`
- `categories.service.ts`
- `auth.service.ts`
- `cart.service.ts`
- `wishlist.service.ts`
- `checkout.service.ts`
- `orders.service.ts`
- `admin-products.service.ts`
- `admin-orders.service.ts`

---

## 11. Backend Direction (Reserved for Later)

The backend is intentionally not fully specified yet. The current agreed direction is:
- NestJS.
- TypeScript.
- PostgreSQL.

When backend work begins, revisit and finalize:
- NestJS modules and domain boundaries.
- Database schema and migrations.
- ORM selection.
- Authentication and authorization.
- API contracts and error format.
- Inventory and order transaction rules.
- Shipping fee rules.
- Admin role permissions.
- Deployment and environment configuration.

Do not prematurely generate backend implementation or lock in unconfirmed backend libraries. The frontend should remain backend-ready through domain types and service boundaries.

---

## 12. Quality & Acceptance Criteria

### Visual
- Homepage follows the supplied reference's structure and brand identity.
- Navy/off-white palette is consistent across all customer pages.
- Product imagery is realistic, consistent, and not visibly distorted.
- Typography and RTL alignment are correct.
- All pages are responsive and usable on touch screens.

### Functional
- Search, filters, sorting, and clear-filters work with mock data.
- Product variant selection affects cart line identity and displayed price where applicable.
- Cart quantity, removal, subtotal, and persistence work.
- Wishlist add/remove and persistence work.
- Checkout validation works and successful mock submission produces an order confirmation.
- Admin product and order screens support the required mock interactions.
- Loading, empty, and error states are present where relevant.

### Engineering
- TypeScript strictness and existing project conventions are respected.
- No duplicated business logic across components.
- No direct mock data imports scattered through UI components.
- No hardcoded totals or shipping fees repeated across the application.
- Components are appropriately split and reusable.
- Existing scripts, dependencies, and configuration are inspected before changes.
- Lint, typecheck, and build scripts are run when available.

---

## 13. Implementation Milestones

1. Inspect repository and `package.json`; confirm Next.js, Tailwind, TypeScript, shadcn setup and current conventions.
2. Establish design tokens, fonts, global styles, RTL, and base layout.
3. Build shared UI foundations and header/footer.
4. Build homepage sections to match the reference.
5. Build product catalog, filters, sorting, and product details.
6. Build authentication forms and validation.
7. Build wishlist and cart state/persistence.
8. Build checkout and mock order confirmation.
9. Build admin layout, product management, and order management.
10. Complete responsive QA, accessibility checks, and visual polish.
11. When ready, implement NestJS/PostgreSQL backend and replace mock service implementations.

---

## 14. Decisions to Confirm Later
These are intentionally left open rather than silently assumed:
- Final logo and ownership/availability of brand assets.
- Final product categories and catalog content.
- Whether checkout requires login or supports guest checkout.
- Whether email is mandatory at checkout.
- Shipping fee policy and whether it varies by city/area.
- Exact product variant combinations and whether all products support grind selection.
- Currency and money precision strategy.
- Whether customer order history is part of the first frontend release.
- Final backend ORM and authentication/session strategy.
