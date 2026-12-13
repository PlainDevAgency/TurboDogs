# Turbo Dogs — Interactive Menu, Online Ordering & Scroll-Animated Mascot

Build a vibrant, fast-loading restaurant website and online ordering storefront for **Turbo Dogs** (Kalkere, Bengaluru), matching the brand's cobalt-blue and electric-lime menu aesthetic, featuring an interactive DIY Hot Dog & Toppings Builder, delivery/kerbside/dine-in ordering with live order tracking, and a scroll-driven cartoon hot dog mascot that walks and bounces smoothly from right to left.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following product and motion choices were confirmed during clarification and will govern the build:

- **Confirmed Menu Scope**: Combines the exact items from your menu photo (`Vegan Sausage ₹220` and all 6 sides with vegan star markers) with the full DIY lineup referenced in customer reviews (`Classic Frankfurter`, `Smoked Bacon Dog`, `Jamaican Jerk Dog`, fluffy bun options, custom toppings, and mix-and-match sauces).
- **Confirmed Scroll Mascot Motion**: The retro cartoon hot dog PNG starts on the right side of the hero section and smoothly walks and bounces over to the left side as visitors scroll down the page.
- **Defaulted Ordering & Delivery Flow**: Since the checkout question was skipped, we will implement the recommended **full cart drawer + Delivery / Kerbside Pickup / Dine-In checkout + persistent live order tracker** (persisted locally in the browser so active orders survive page refreshes without requiring account login).

---

## 1. Overview & Core Concept

- **What It Does**: Lets Bengaluru customers explore Turbo Dogs' menu, customize hot dogs step-by-step (sausage, fluffy bun, toppings, and sauces), add signature sides, choose Delivery, Kerbside Pickup, or Dine-In, place an order, and track preparation progress in real time.
- **Target Audience**: Local hot dog lovers, late-afternoon/evening snackers (opens 4:30 PM), and vegan diners in Kalkere / NRI Layout, Bengaluru looking for quick mobile or desktop ordering.
- **Key Value**: Brings Turbo Dogs' playful in-store "choose your own toppings and sauces" experience online with zero friction, unmistakable brand personality, and instant price transparency (`₹1–400` per person range).

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Arrival & Scroll Mascot Journey**: Visitors land on the cobalt-blue Hero showcasing the **TURBO DOGS** wordmark, Kalkere rating & opening hours (`4.8 · 13 reviews · Opens 4:30 PM`), service mode pills (`Delivery`, `Kerbside Pickup`, `Dine-In`), and the cartoon hot dog mascot on the right. Scrolling triggers a smooth walking-and-bouncing stride from right to left that guides attention directly into the DIY Hot Dog Builder.
2. **Interactive DIY Hot Dog Builder**: Customers select a sausage base (`Vegan Sausage ₹220`, `Classic ₹180`, `Smoked Bacon ₹240`, `Jamaican Jerk ₹230`), choose a fluffy bun, toggle toppings (`Crispy Bacon Bits`, `Jalapeño Relish`, `Caramelized Onions`, `Tangy Pickled Slaw`, `Melted Cheddar`, `Fried Shallots`), and pick sauces (`Jamaican Jerk Mayo`, `Tangy House Mustard`, `Smoky Chipotle BBQ`, `Garlic Aioli`, `Sweet Chili Glaze`, `Classic Ketchup`). A live layered hot dog illustration updates immediately alongside the `₹` total before adding to the bag.
3. **Signature Menu & Quick Sides**: Customers browse the cobalt-blue "Pick Your Mains & Pick Your Sides" board (filtered by `All`, `Mains`, `Sides`, `Vegan Picks`), inspect vegan star markers (`★`), and add sides like `Cheesy Corn Triangle (6 ps) ₹130`, `Cheesy Pizza Sticks (6 ps) ₹170`, `Vegan Meat Nuggets (3 ps) ₹170`, `Potato Wedges (8 ps) ₹170`, `Potato Fingers ₹120`, and `Nachos ₹120` in one click.
4. **Bag Drawer, Checkout & Order Tracker**: Clicking `Order Bag` opens a slide-over drawer displaying custom toppings/sauces per dog, quantity controls, and checkout tabs for **Delivery** (address & Kalkere/Bengaluru delivery estimate), **Kerbside Pickup** (vehicle/arrival note), or **Dine-In**. Submitting places the order and switches to a live step-by-step order tracker.

### Visual Identity & Theme

- **Aesthetic Direction**: Energetic street-food pop aesthetic directly matching the Turbo Dogs menu card and green-tiled Kalkere storefront.
- **Color Palette & Contrast**:
  - *Primary Brand Canvas (Hero & Menu Board)*: Signature Turbo Cobalt Blue (`#414AF0`) with crisp white (`#FFFFFF`) typography.
  - *High-Intent Accent*: Electric Lime (`#62FF00`) for display headings, vegan star badges, and primary CTAs (paired with deep charcoal `#0F172A` button text for >12:1 contrast).
  - *Structural Builder & Checkout Surfaces*: Clean bright canvas (`#F8FAFC` / `#FFFFFF`) with cobalt borders and Forest Storefront Green (`#155932`) accents inspired by the shop exterior tiles, ensuring high legibility during multi-step topping selection and checkout.
- **Typography & Hierarchy**:
  - *Display*: `Bricolage Grotesque` (or `Outfit` extra-bold) for punchy rounded street-food headings mirroring the Turbo Dogs logo.
  - *Body & UI*: `Plus Jakarta Sans` for crisp menu descriptions and controls, paired with `tabular-nums` for all `₹` prices and cart totals.
- **Layout & Navigation**: Clean 3-zone header (`Turbo Dogs` wordmark — 4 single-line links `Builder`, `Menu`, `Reviews`, `Visit` — `Order Bag` CTA button). Four focused sections total (`Hero` -> `DIY Hot Dog Builder` -> `Signature Menu Board` -> `Reviews & Storefront Footer`).

### Interactive Feedback & Motion

- **Scroll-Linked Mascot Walk & Bounce**: Powered by `motion/react` `useScroll` + `useTransform` on compositor-only `transform` properties (`translateX`, `translateY`, `rotate`), smoothly moving the transparent-cutout cartoon hot dog from right to left across the viewport with a lively walking bounce (respecting `prefers-reduced-motion`).
- **Builder & Cart Micro-Interactions**: Instant visual sauce drizzle/topping layer updates in the DIY preview, snappy `<200ms` hover states, and immediate bag count + toast feedback on add-to-cart.

---

## 3. Key Product Decisions & Trade-Offs

- **Client-Side Canvas Cutout for Mascot PNG**
  - *Chosen Approach*: Apply a lightweight one-time client-side alpha-channel cleanup (with safe fallback) to strip the solid white backdrop from the attached cartoon hot dog PNG so it walks cleanly over the cobalt-blue hero without a rectangular white box.
  - *Why*: Preserves the exact provided character artwork while letting it float and walk organically across colored backgrounds.
  - *Alternatives Considered*: Keeping the image inside a white circular badge (less seamless during horizontal scroll travel).
- **Local Persistence for Cart & Order Tracking**
  - *Chosen Approach*: Store the shopping bag, delivery address details, and active order status progression in `localStorage` with timed stage transitions (`Confirmed` -> `Grilling` -> `Saucing` -> `Out for Delivery / Ready`).
  - *Why*: Delivers a complete, friction-free ordering and live tracking loop immediately with zero mandatory sign-up wall.
  - *Alternatives Considered*: Requiring customer login/database accounts, which adds friction for quick ₹1–400 street-food orders.
- **Dedicated DIY Builder + Faithful Menu Board Split**
  - *Chosen Approach*: Pair an interactive multi-step customizer workspace (light readable surface) with the iconic cobalt-and-lime menu board below it.
  - *Why*: Honors the exact look of the uploaded menu design while keeping complex topping/sauce checkboxes effortless to scan and tap on both mobile and desktop.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

```
┌──────────────────────────────────────────────────────────────────────────┐
│                     Turbo Dogs Web Application                           │
├──────────────────────────────────────────────────────────────────────────┤
│  Header (3-Zone Top Bar: Wordmark | Nav Links | Order Bag Trigger)       │
│  ┌──────────────────────────┐    ┌────────────────────────────────────┐  │
│  │ Scroll Mascot Controller │───>│ Motion Transform Layer             │  │
│  │ (useScroll + Cutout PNG) │    │ Right -> Left Walk & Bounce Track  │  │
│  └──────────────────────────┘    └────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────────────────────┤
│  Section 1: Hero Stage (Service Mode Toggle, Ratings, Quick CTA)         │
│  Section 2: DIY Hot Dog Builder (Sausage, Bun, Toppings, Sauces, Preview)│
│  Section 3: Cobalt & Lime Menu Board (Mains + Sides, Vegan ★, Filters)   │
│  Section 4: Reviews, Storefront Photo & Kalkere Directions Footer        │
├──────────────────────────────────────────────────────────────────────────┤
│  Slide-Over Bag & Checkout Drawer <──> LocalStorage Order & Cart Store   │
│  (Itemized Customizations, Delivery/Kerbside/Dine-In, Live Tracker)      │
└──────────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - `MenuItem`: `{ id, name, category: 'main' | 'side' | 'drink', price, pieceCount?, isVegan, badge?, description }`
  - `CustomDogConfig`: `{ sausageId, bunId, toppingIds[], sauceIds[], quantity, specialNote }`
  - `CartItem`: Unified item supporting either standalone menu items (`Cheesy Corn Triangle`, `Nachos`, etc.) or customized DIY hot dogs with full itemized price calculation.
  - `OrderRecord`: `{ orderId, mode: 'delivery' | 'kerbside' | 'dine-in', customerName, phone, addressOrNote, paymentMethod, items, subtotal, deliveryFee, total, status, createdAt }`
- **Interactive Component & State Mapping**:
  - **Scroll Mascot Controller**: Binds window scroll progress `[0, 0.35]` to horizontal translation (`+X` right to `-X` left) and sinusoidal bounce (`translateY` + subtle stride rotation), automatically falling back to static positioning when reduced motion is enabled.
  - **DIY Hot Dog Builder**: Computes unit price dynamically (`base sausage + bun upgrade + paid toppings + extra sauces beyond 3 free`), prevents invalid empty base state, and dispatches complete custom `CartItem` payloads to the bag state.
  - **Bag & Checkout Drawer**: Validates required delivery address/phone fields before order submission, calculates free delivery threshold (e.g., free over ₹350, ₹30 flat fee otherwise in Kalkere/Bengaluru), persists the new `OrderRecord`, clears the cart, and renders the live step-by-step order tracker modal/panel.
