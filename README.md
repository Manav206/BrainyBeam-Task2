# ARCHIVE — Curated Atelier Mobile E-Commerce App

A vanilla HTML/CSS/JS mobile-first e-commerce web application built without frameworks, featuring a cream (`#FBF9F4`), ink (`#0f1215`), and orange (`#F04A12`) editorial design language with dark mode support.

## File Structure

- `index.html` — App shell, auth screens (Sign In, Sign Up, Forgot Password), bottom sheet container, and toast.
- `style.css` — Design tokens, responsive mobile frame, dark mode, animations, and component styles.
- `app.js` — Application state (`localStorage`-backed), views, routing, validation, gestures, and admin catalog.

## Features

1. **Authentication & Recovery**:
   - Sign in validated against `localStorage` users (`ar_users`).
   - Full Sign Up flow (Name, Email, Password, Confirm Password).
   - Forgot Password screen with simulated 4-digit OTP verification.
2. **Home, Categories & Flash Sale**:
   - Live countdown flash sale, trending grid, category browser, and dark/light mode toggle.
   - Dynamic "Deliver to" header synced with the active address book entry.
3. **Product Detail Upgrades**:
   - Swipeable multi-slide image gallery with arrow controls and dot indicators.
   - Variant picker (color/size) that updates price and stock status (`Only X left`, `In Stock`, `Out of Stock`).
   - Star ratings, persisted reviews list, and interactive "Write a Review" form.
4. **Search & Filter Bottom-Sheet**:
   - 250ms debounced search input with recent and trending queries.
   - Filter bottom-sheet with max-price range slider, category chips, in-stock toggle, and sort options.
5. **Cart & Multi-Step Checkout**:
   - Variant-aware cart with quantity controls, item removal animation, and `ARCHIVE10` promo code (10% off).
   - 3-step checkout (`Address` → `Delivery Option` → `Payment`) with 10-digit mobile & 6-digit pincode validation, and Card / UPI payment forms.
   - Order Confirmation screen with interactive 4-stage timeline (`Placed` → `Packed` → `Shipped` → `Delivered`).
6. **Address Book**:
   - Add, edit, delete, and switch active delivery addresses in Profile or from the Home header.
7. **Notifications**:
   - Order & offer notifications screen with unread red dot indicator on the bell icon that clears when viewed.
8. **Hidden Admin Demo Page**:
   - Add, edit, delete, or reset catalog products stored in `localStorage`.
9. **UX Polish & Accessibility**:
   - Skeleton loaders, pull-to-refresh gesture, left-edge swipe-back, empty-state SVG illustrations, `aria-label` attributes, `:focus-visible` outlines, and `Escape` / `Enter` keyboard support.

## Test Credentials & Shortcuts

- **Demo Account**: `demo@archive.com` (or `9876543210`) / `password123`
- **Promo Code**: `ARCHIVE10` (10% discount in Bag)
- **Hidden Admin Route**: Append `#admin` to the URL after signing in, tap the Profile avatar 5 times, or click `Admin` in the Profile footer.
