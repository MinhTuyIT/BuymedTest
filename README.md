# 📱 BuymedTest – Quick Order (Technical Assignment)

## 1. Overview

BuymedTest is a **React Native mobile application** built as a technical assignment.  
The goal is to demonstrate how to design and implement a **product listing & quick ordering flow** with good state management, performance awareness, and clean architecture.

The app simulates a **pharmacy quick-order workflow**, allowing users to search medicines, filter by category, adjust quantities, and review cart totals in real time.

---

## 2. Features

### Product List

- Display list of medicines
- Each product includes:
  - Name
  - Category
  - Price
  - Rx badge (for prescription products)
  - Quantity controls (+ / –)

### Search & Filter

- Search by product name (case-insensitive)
- Debounced search (300ms)
- Filter by category:
  - All
  - Pain Relief
  - Antibiotic
  - Supplement
  - Allergy
  - Gastro

### Cart / Quick Order

- Increase / decrease product quantity
- Quantity constraints:
  - Minimum: `0`
  - Maximum: `99`
- Cart summary displays:
  - Total SKUs
  - Total quantity
  - Total amount
- Products with quantity `0` are excluded from cart

### UX Handling

- Empty state when no search results
- Stable UI when fast typing or rapid quantity changes

---

## 3. Tech Stack

- **React Native 0.75**
- **TypeScript**
- **Redux Toolkit**
- Redux Persist
- React Navigation
- FlatList for virtualization

---

## 4. How to Run the App

### Requirements

- Node.js `>= 18`
- Yarn `3.6.4`
- React Native CLI environment
- Android Studio / Xcode
- CocoaPods (iOS)

---

### Install Dependencies

```bash
yarn setup
```

### Run Application

```bash
yarn start
```

```bash
yarn android
# or
yarn ios
```

## 4. Technical Decisions

### 4.1 State Management

- Redux Toolkit is used for global state

- Medicine list and cart quantities are stored together to avoid state duplication

```bash
medicine: {
  listMedicines: [
    {
      id,
      name,
      category,
      price,
      isPrescription,
      quantity
    }
  ]
}
```

### 4.2 Cart Quantity Handling

```bash
changeCartQuantity({ id, quantity })
```

#### Constraints enforced in UI layer:

- quantity >= 0

- quantity <= 99

### 4.3 Search & Filter Strategy

- Filtering is computed using useMemo
- Depends on:
  - medicine list
  - selected category
  - debounced search text

```bash
useMemo(() => filterLogic(), [
listMedicines,
debouncedSearchText,
selectedCategory
]);
```

### 4.4 Debounced Search

- Custom useDebounce hook (default delay 300ms)

- Delay: 300ms

### 4.5 List Performance

- FlatList is used for virtualization

- Optimizations applied:

  - useCallback for renderItem, handlers

  - Stable keyExtractor

  - Avoid inline functions

### 4.6 UI Layout Decisions

Cart summary is rendered as a bottom component

Avoided absolute positioning inside FlatList

## 5. Project Structure

```bash
src/
├── AppContainer/
│   └── index.tsx
│
├── components/
│
├── constants/
│   ├── screenKeys.ts
│   └── vars.ts
│
├── hooks/
│   └── useDebounce.ts
│
├── modules/
│   ├── base/
│   └── medicine/
│
├── navigation/
│   ├── initNavigation.ts
│   └── NavigationActions.ts
│
├── redux/
│   ├── reducers.ts
│   ├── sagas.ts
│   └── store.ts
│
├── screens/
│   └── Home/
│       ├── index.tsx
│       └── styles.ts
│
└── index.ts
```

#### Folder Responsibilities

- AppContainer/

  - Application bootstrap layer

```bash
Wraps:

Redux Provider

PersistGate

Navigation container

Keeps app initialization logic separate from entry point
```

- components: Reusable UI components, Stateless and screen-agnostic, Receive data via props only (no direct Redux access)

- constants: Centralized constants and configuration

- hooks: Custom reusable hooks

- modules: Feature-based state and business logic.

- navigation

  - Centralized navigation setup

    - initNavigation.ts

  - Stack and screen configuration

    - NavigationActions.ts

Navigation helpers for triggering navigation outside components

- redux Global Redux configuration.

```bash
store.ts: Store setup and middleware

reducers.ts: Root reducer

sagas.ts: Root saga (prepared for async/API flows)
```

- screens: Screen-level containers.

## 6 Trade-offs

Given more time, the following improvements would be implemented to make the application closer to a real production system.

### 1. Dedicated Cart & Order Screens

- Introduce a **separate Cart screen** instead of only an inline cart bar
- Allow users to:
  - Review all selected products
  - Adjust quantities in one place
  - Remove items explicitly
- Improve clarity and reduce cognitive load when managing larger orders

### 2. Clear Order Creation Flow

- Add an **Order Confirmation screen** to finalize the purchase
- Explicit order steps:
  1. Select products
  2. Review cart
  3. Confirm order
  4. Show order success / failure state
- Persist created orders and display them in an **Order History screen**

### 3. Improved State Separation

- Separate state into clearer domains:
  - `medicine` (product catalog)
  - `cart` (selected items & totals)
  - `order` (order creation & history)
- This would improve:
  - Readability
  - Scalability
  - Long-term maintainability

### 4. Performance & Data Optimization

- Introduce **Reselect selectors** for:
  - Total quantity
  - Total amount
  - Filtered product lists
- Avoid unnecessary recalculations when state grows

### 5. UX Enhancements

- Add animations for:
  - Quantity changes
  - Cart updates
- Sticky category header during scrolling
- Skeleton loading states for better perceived performance

### 6. Testing Improvements

- Expand unit tests for:
  - Cart logic
  - Order creation logic
- Add more Detox E2E tests for:
  - Full order flow (add → cart → confirm → success)
  - Error handling scenarios

### 7. Accessibility

- Add proper accessibility labels for interactive elements
- Improve screen reader support for cart and order flows
- Ensure touch targets meet accessibility guidelines
