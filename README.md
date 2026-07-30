# 🛒 Full Stack E-Commerce Website

A modern full-stack E-Commerce platform built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). The application provides a complete online shopping experience with secure authentication, product management, Cloudinary image uploads, an admin dashboard, and secure payment integration.

## 🚀 Features

### Customer
- User Registration & Login
- JWT Authentication
- Browse Products
- Search & Filter Products
- Product Details Page
- Shopping Cart
- Checkout
- Secure Online Payment
- Order History
- Responsive Design

### Admin
- Admin Dashboard
- Add, Update & Delete Products
- Manage Categories
- Manage Orders
- Manage Users
- Upload Product Images using Cloudinary

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Context API / Redux *(if used)*
- CSS / Tailwind CSS / Bootstrap

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Services
- Cloudinary (Image Upload & Storage)
- Secure Payment Gateway (Stripe / Razorpay / PayPal)
- JWT Authentication
- Bcrypt Password Hashing

---

## 📂 Project Structure

```
Fullstackecommercewebsite
│
├── admin/         # Admin Dashboard
├── backend/       # Express API & MongoDB
├── frontend/      # React Application
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/Fullstackecommercewebsite.git
```

### Install Dependencies

Backend

```bash
cd backend
npm install
```

Frontend

```bash
cd frontend
npm install
```

Admin

```bash
cd admin
npm install
```

---

## Environment Variables

Create a `.env` file inside the **backend** folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

PAYMENT_SECRET_KEY=your_payment_secret
```

---

## ▶️ Run the Project

Backend

```bash
cd backend
npm run dev
```

Frontend

```bash
cd frontend
npm start
```

Admin

```bash
cd admin
npm start
```

---

## 🔐 Security

- JWT Authentication
- Password Hashing using Bcrypt
- Protected Routes
- Secure Payment Processing
- Environment Variables
- Input Validation

---


## 🚀 Future Improvements

- Product Reviews & Ratings
- Wishlist
- Coupon System
- Email Notifications
- Inventory Management
- AI Product Recommendations

---

## 👨‍💻 Author

**Muhammad Saad**

GitHub: https://github.com/MuhammadSaad0311

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub.
