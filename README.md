# Quickeee — Shopping Experience

A responsive e-commerce shopping application built as part of the Quickeee Software Development Engineer Intern assignment.

The application provides a complete shopping experience, from browsing products and applying coupons to checkout and mock payment confirmation.

<img width="1871" height="867" alt="Screenshot 2026-12-20 012444" src="https://github.com/user-attachments/assets/e2b7e483-f1c3-4100-b7c9-15678f88d0b2" />


## Live Demo

- Live Website: https://quickeee-shopping-flow-coral.vercel.app/
- GitHub Repository: https://github.com/AnilMende/quickeee-shopping-flow
- Demo Video : https://drive.google.com/file/d/1y5zQo18DK_XEUFbJtDBvZE8EPTW8DJu8/view?usp=sharing

## Features

### 1. Product Listing
- Browse a catalogue of products.
- Sort products by price and discount.
- Filter products based on available options.
- Select product variants and add products to the shopping bag.
- View the live shopping bag item count.

### 2. Shopping Bag
- View selected products, variants, and quantities.
- Increase or decrease product quantities.
- Remove products from the bag.
- View a detailed price breakdown, including MRP, discounts, coupon discounts, delivery charges, and final payable amount.
- Persistent cart data across page refreshes.

### 3. Coupons
- Browse available and unavailable coupons.
- Apply flat and percentage-based discounts.
- Validate coupon codes against minimum order values.
- Apply or remove coupons and view updated totals.

### 4. Checkout & Payment
- View and update delivery address details.
- Choose from UPI, card, net banking, and cash on delivery.
- Validate UPI IDs and card details.
- Detect supported card networks.
- Restrict cash on delivery to eligible orders.
- Display the final payable amount.
- Show a processing state and prevent duplicate payment submissions.

### 5. Order Confirmation
- Display order ID, amount paid, payment method, and order date.
- Show purchased items and estimated delivery date.
- Clear the shopping bag when continuing shopping.

> **Note:** Payments are simulated for demonstration purposes. No real payment gateway is connected, and real card details are not collected or stored.

## Technology Stack

- **Frontend:** React.js
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM
- **State Management:** React Context API and useReducer
- **Persistence:** Browser LocalStorage
- **Icons:** Lucide React
- **Language:** JavaScript

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/AnilMende/quickeee-shopping-flow.git
```

### 2. Navigate to the project directory

```bash
cd quickeee-shopping-flow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

http://localhost:5173

### 5. Run the linter

```bash
npm run lint
```

### 6. Create a production build

```bash
npm run build
```

The production-ready files are generated in the `dist` directory.

### 7. Preview the production build locally

```bash
npm run preview
```

### Screenshots

<img width="1861" height="861" alt="Screenshot 2026-12-20 012631" src="https://github.com/user-attachments/assets/53f816fe-ed47-4e6b-a444-2beb5f23db38" />


<img width="1867" height="856" alt="Screenshot 2026-12-20 012818" src="https://github.com/user-attachments/assets/80b153b9-4f09-455b-b13b-d610e716d935" />


<img width="1842" height="847" alt="Screenshot 2026-12-20 012918" src="https://github.com/user-attachments/assets/85a07744-9157-46d4-90c5-c4b564622168" />


<img width="1858" height="857" alt="Screenshot 2026-12-20 012955" src="https://github.com/user-attachments/assets/35aa6253-3876-46a5-9218-622ba4f5309c" />


# Quickeee — Design Decisions & Trade-offs

## 1. Design Approach

The primary goal was to build a simple, intuitive shopping experience that allows users to complete the entire purchase journey, from browsing products to order confirmation.

I divided the application into five main screens:

- Product Listing
- Shopping Bag
- Coupons
- Checkout & Payment
- Order Confirmation

Each screen focuses on a specific stage of the shopping journey, keeping navigation and interactions straightforward.

## 2. Key Technical Decisions

**React and Component-Based Architecture**

React was chosen to build reusable UI components and maintain a structured frontend architecture.

**Centralized Cart State**

React Context API and useReducer were used to manage shopping bag state centrally. This keeps product quantities, applied coupons, and cart totals synchronized across screens.

**Separate Utility Functions**

Price calculations, coupon validation, and payment validation were separated into utility modules. This improves code organization and makes the business logic easier to maintain and test.

**LocalStorage Persistence**

Browser LocalStorage was used to preserve shopping bag data across page refreshes without requiring a backend service.

**Responsive Design**

The interface was designed to provide a consistent shopping experience across desktop and mobile screen sizes.

## 3. Trade-offs

- Mock product and coupon data were used instead of integrating external APIs, allowing the core shopping flow to be completed within the assignment timeline.
- Payment processing is simulated rather than connected to a real payment gateway.
- LocalStorage provides basic client-side persistence but does not support cross-device synchronization or user-specific server-side order history.
- The application focuses on the essential shopping journey rather than implementing additional features such as user accounts, wishlists, and order tracking.

## 4. Future Improvements

With additional development time, I would:

- Build a backend API for product, cart, and order management.
- Integrate a secure payment gateway.
- Implement user authentication and persistent order history.
- Add product search, wishlist, and order tracking.
- Introduce automated unit and integration tests.

## 5. Conclusion

The project demonstrates a complete frontend shopping flow with centralized state management, reusable components, pricing logic, coupon validation, payment validation, and order confirmation.

