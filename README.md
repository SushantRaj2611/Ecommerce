# Sushant kart — Full-Stack E-Commerce Web Application

A full-stack MERN E-Commerce web application featuring user authentication, role-based access (Admin & Customer), product catalog management, shopping cart functionality, and order checkout.

## 🚀 Tech Stack

- **Frontend:** React.js, JavaScript (ES6+), HTML5, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT & bcrypt
- **Tools:** Git, GitHub, REST APIs

## ✨ Features

- **User Authentication & Authorization:** Secure registration and login with encrypted passwords and role-based access (`admin` and `user`).
- **Product Catalog:** Browse products with pricing, categories, brands, ratings, stock availability, and descriptions.
- **Database Seeding:** Built-in `seed.js` script to populate initial product data and create a default admin account.
- **Shopping Cart & Checkout:** Add/remove items, manage quantities, and complete orders via dedicated checkout flows.
- **Order Management:** Backend API routes for handling customer orders.

## 📁 Project Structure

```text
ecommerce/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   ├── .env
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── Components/
│   │   └── data/
│   └── package.json
└── README.md
