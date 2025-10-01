# 🛒 Mini E-Commerce App (Next.js + Fakestore API)

This is a mini e-commerce application built with Next.js, TypeScript, Tailwind CSS, and Redux Toolkit.
It uses the Fakestore API
 for product data and implements features like product listing, filtering, search, cart management, and wishlist functionality.

 ---

 ## 🚀 Features
 ### 📦 Product Collection Page (/products)

- Fetch and display products from https://fakestoreapi.com/products.

- Show product details: image, title, price, category, description, and rating.

- Search bar to filter products by name.

- Category filter using /products/categories.

### 🛍 Product Page (/products/[id])

- Dynamic product details page.

- Show title, description, image, price, category, and rating.

Buttons:

- Add to Cart 🛒

- Buy Now ⚡

- Wishlist ❤️

### 🛒 Cart Page (/cart)

- Display all added products with title, image, price, and quantity.

- Show total price at the bottom.

- Remove products from cart. 

---

### 🛠️ Tech Stack

- Frontend Framework: Next.js (Latest)

- Language: TypeScript

- Styling: Tailwind CSS

- State Management: Redux Toolkit

- API Integration: Fakestore API

---

### 📂 Project Structure

 - mini-ecommerce/
 - │── app/                     # Next.js App Router
 - │   ├── products/            # Product listing & product details pages
 - │   ├── cart/                # Cart page
 - │   └── layout.tsx           # Layout wrapper
 - │
 - │── components/              # Reusable UI components
 - │── redux/                   # Redux Toolkit slices & store
 - │── styles/                  # Global styles (Tailwind)
 - │── utils/                   # Helper functions (API fetch, etc.)
 - │
 - │── package.json
 - │── tsconfig.json
 - │── tailwind.config.js
 - │── README.md

 ---

 ### ⚙️ Installation & Setup

Clone the repository
```
git clone https://github.com/Kumarshailesh9/mini-store.git
cd mini-store
```

Install dependencies
```
npm install
```

Run the development server
```
npm run dev
```

- Open http://localhost:3000
 in your browser 🚀
---

 ### 🎯 Future Enhancements

- User authentication (Login/Signup).

- Persist cart & wishlist in localStorage or DB.

- Checkout flow with payment gateway integration.

- Responsive UI improvements.
