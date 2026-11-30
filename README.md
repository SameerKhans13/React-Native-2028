# CampusStore Mobile 🎓

A mobile campus-essentials browsing application built with **React Native**, **Expo**, **Expo Router**, and **TypeScript**. Designed for university students to explore lecture stationery, study snacks, tech accessories, dorm gear, lab tools, and campus merchandise.

Developed as a progressive 5-milestone project adhering strictly to Class 1 & Class 2 core React Native fundamentals.

---

## 📌 Milestones & Git Submission Tags

| Milestone | Tag | Description | Status |
| :--- | :--- | :--- | :--- |
| **A1** | `assignment-1` | Static Home foundation shell with SafeAreaView, Flexbox header, search bar, and category section | ✅ Complete |
| **A2** | `assignment-2` | Interactive Home with controlled search query, conditional preview, and data-driven CategoryCard grid | ✅ Complete |
| **A3** | `assignment-3` | Category Navigation with Expo Router Stack + Tabs, dynamic `[id]` route, and 404 fallback | ✅ Complete |
| **A4** | `assignment-4` | Typed Product catalog (`Product[]`), category filtering, reusable `ProductCard`, and ADD action | ✅ Complete |
| **A5** | `assignment-5` | Responsive two-column `FlatList`, columnWrapperStyle, header/empty states, polish & documentation | ✅ Complete |

---

## 🗺️ Navigation Architecture

```text
RootLayout (Stack Navigator - src/app/_layout.tsx)
 ├── (tabs) [AppTabs Navigator - src/app/(tabs)/_layout.tsx]
 │    ├── index.tsx     (HomeScreen - "/")
 │    │    ├─ Campus Header (Brand, Tagline, Pickup Hub Location)
 │    │    ├─ Controlled Search Input (Live Query Preview, Clear Button)
 │    │    ├─ Category Grid (CategoryCard with image, name, press feedback)
 │    │    └─ router.push({ pathname: '/category/[id]', params: { id } })
 │    │
 │    └── explore.tsx   (ExploreScreen - "/explore")
 │         └─ Campus Hub Directory, Operating Hours, Pickup Guidelines
 │
 └── category/[id].tsx  (Dynamic Category Screen - "/category/[id]")
      ├─ useLocalSearchParams<{ id: string }>()
      ├─ categories.find(item => item.id === id)
      ├─ products.filter(product => product.categoryId === id)
      ├─ Valid Category + Products:
      │    └─ Two-Column FlatList (numColumns={2}, columnWrapperStyle)
      │         ├─ ListHeaderComponent: Category Title & Item Count Badge
      │         └─ renderItem: Reusable ProductCard with ADD press alert
      ├─ Valid Category with 0 Products:
      │    └─ ListEmptyComponent ("No items currently stocked")
      └─ Invalid Category ID (e.g. /category/999):
           └─ Distinct "Category not found" state with Back navigation
```

---

## 📁 Project Folder Structure

```text
├── assets/                  # Icons, splash screen, and tab assets
├── assignments/
│   └── 1.md                 # 5 Progressive Assignments Specification
├── src/
│   ├── app/
│   │   ├── _layout.tsx      # Root Stack Navigator (ThemeProvider & Stack.Screen)
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx  # Tabs layout wrapper (AppTabs)
│   │   │   ├── index.tsx    # CampusStore Home Screen (Search & Category Grid)
│   │   │   └── explore.tsx  # Campus Hub Directory Screen
│   │   └── category/
│   │       └── [id].tsx     # Dynamic Category Route (FlatList, Header, Empty & Invalid states)
│   ├── components/
│   │   ├── CategoryCard.tsx # Reusable Category Card component with image & fallback
│   │   ├── ProductCard.tsx  # Reusable Product Card component (name, image, ₹ price, ADD)
│   │   └── app-tabs.tsx     # Native Tabs component
│   └── data/
│       ├── categories.ts    # Category type definition and campus categories catalog
│       └── products.ts      # Product type definition and campus products catalog
├── app.json                 # Expo application configuration
├── package.json             # Dependencies and build scripts
└── tsconfig.json            # TypeScript configuration with path aliases (@/*)
```

---

## 🧬 TypeScript Data Models

### Category Model (`src/data/categories.ts`)
```typescript
export type Category = {
  id: string;     // Unique identifier, e.g. 'stationery', 'snacks'
  name: string;   // Display name, e.g. 'Stationery & Notebooks'
  image: string;  // Category illustration or photo URL
};
```

### Product Model (`src/data/products.ts`)
```typescript
export type Product = {
  id: string;          // Unique product ID, e.g. 'prod-1'
  categoryId: string;  // Foreign key matching Category.id
  name: string;        // Product title (max 2 lines)
  price: number;       // Numeric price in INR (e.g. 120)
  quantity: string;    // Pack size or spec (e.g. '300 Pages • Ruled')
  image: string;       // Product image URL
};
```

---

## 🧪 Test Scenarios & Acceptance Cases

| Test Scenario | Steps to Reproduce | Expected Result |
| :--- | :--- | :--- |
| **Home Screen Render** | Launch app | CampusStore header displays app name, tagline, and pickup hub. Search bar and category grid render cleanly. |
| **Controlled Search** | Type "notebook" in search bar | Clear `✕` button appears. Preview label displays "Searching for: notebook". Tapping `✕` resets input. |
| **Category Navigation** | Tap "Stationery & Notebooks" | Route transitions to `/category/stationery`. Header title shows "Stationery & Notebooks". Displays only stationery products. |
| **ADD Product Press** | Tap "ADD" on any product card | An Alert dialog pops up: `"[Product Name] (₹[Price]) selected!"` confirming the action without mutating cart state. |
| **Valid Empty Category** | Tap "Dorm Furniture (Seasonal)" | Opens `/category/dorm-furniture`. Displays `ListEmptyComponent` stating inventory is replenished before midterms. |
| **Invalid Category Route** | Navigate to `/category/999` | Displays dedicated "Category not found" view with error icon and a "← Back to Campus Home" button. No app crash. |
| **Back Navigation** | Tap Back button from Category screen | Returns smoothly to HomeScreen preserving scroll position and state. |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v22+ recommended)
- npm or bun

### Installation
```bash
# Clone the repository
git clone https://github.com/SameerKhans13/React-Native-2028.git
cd React-Native-2028

# Install dependencies
npm install
```

### Run the Application
```bash
# Start the Expo development server
npx expo start

# Open on specific platforms:
npx expo start --android  # Android Emulator
npx expo start --ios      # iOS Simulator
npx expo start --web      # Web Browser
```

### Run Verification Checks
```bash
# TypeScript type check (must pass with 0 errors)
npx tsc --noEmit

# Lint check
npx expo lint
```

---

## 🎓 Classroom Viva Review Guide

1. **Why does a React Native screen use `Text` instead of raw strings inside `View`?**  
   React Native does not use a browser DOM. Native platforms (Android `TextView` and iOS `UILabel`) require text primitives to be explicitly wrapped in `Text` to be measured and rendered.

2. **Why is the search `TextInput` called "controlled"?**  
   The input value is driven by React component state (`value={searchQuery}`), and updates are routed through `onChangeText={setSearchQuery}`, making React the single source of truth.

3. **Why use `Category[]` and `Product[]` rather than untyped objects?**  
   Static typing guarantees that every required property (`id`, `categoryId`, `price`, `quantity`, `image`) is present at compile time, eliminating undefined runtime property errors.

4. **Why does `product.categoryId` refer to `category.id`?**  
   This establishes a relational foreign-key relationship between products and categories, enabling efficient filtering (`products.filter(p => p.categoryId === id)`).

5. **Why `find()` for category but `filter()` for products?**  
   A route corresponds to exactly one category (`find()` returns the single matching item), whereas a category contains multiple products (`filter()` returns an array of all matches).

6. **What does `renderItem` receive and what does `keyExtractor` return?**  
   `renderItem` receives an object `{ item, index, separators }`. `keyExtractor` returns a unique, stable string key for each row item (`item => item.id`).

7. **When would `FlatList` be better than `ScrollView + map`?**  
   `FlatList` virtualizes off-screen items, lazily rendering only what fits into the viewport. This dramatically optimizes memory and performance for long or growing lists compared to `ScrollView + map` which renders all items at once.
