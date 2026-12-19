# Quickeee — Shopping Experience

A responsive e-commerce shopping application built as part of the Quickeee Software Development Engineer Intern assignment.

The application provides a complete shopping experience, from browsing products and applying coupons to checkout and mock payment confirmation.

## Live Demo

- **Live Website: https://quickeee-shopping-flow-coral.vercel.app/
- **GitHub Repository: https://github.com/AnilMende/quickeee-shopping-flow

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

Make sure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://quickeee-shopping-flow-coral.vercel.app/
```

### 2. Navigate to the project directory

```bash
cd soleform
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

```text
http://localhost:5173
```

### 5. Create a production build

```bash
npm run build
```

The production-ready files are generated in the `dist` directory.

## Project Structure

```text
src/
├── components/
├── context/
├── data/
├── pages/
│   ├── Products.jsx
│   ├── Bag.jsx
│   ├── Coupons.jsx
│   ├── Checkout.jsx
│   └── Success.jsx
├── utils/
├── App.jsx
└── main.jsx
```

## Implementation Notes

- Product, coupon, address, and payment information are handled using mock data.
- Cart state is managed centrally to keep product quantities, coupons, and totals synchronized.
- Price calculations and validation logic are separated into utility modules.
- Payment processing is simulated on the frontend.
- The application is deployed for public access.

## Future Improvements

- Integrate a backend for persistent user accounts and orders.
- Add a real payment gateway in a secure, production-ready environment.
- Introduce product search and wishlist functionality.
- Add order history and tracking.

## Acknowledgement

Built as part of the Quickeee Software Development Engineer Intern engineering assignment.
