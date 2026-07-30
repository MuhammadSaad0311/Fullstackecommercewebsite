# Full Stack E-Commerce Website 🛒

A modern, scalable MERN Stack e-commerce platform that delivers a seamless online shopping experience with secure authentication, Cloudinary-powered image management, and integrated online payment processing.

## ✨ Key Features

- **🛍️ Product Catalog**: Browse products with categories, search, and filtering.
- **🔐 Secure Authentication**: JWT-based user authentication and authorization.
- **🛒 Shopping Cart**: Add, update, and remove products from the cart.
- **💳 Secure Payment Integration**: Fast and secure online checkout.
- **📦 Order Management**: Place orders and track order history.
- **☁️ Cloudinary Integration**: Upload and manage product images efficiently.
- **👨‍💼 Admin Dashboard**: Manage products, users, and customer orders.
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT & Bcrypt
- **Cloud Storage**: Cloudinary
- **Payment Gateway**: Secure Payment Integration
- **API Testing**: Postman

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (Local or MongoDB Atlas)
- **Cloudinary Account**
- **Payment Gateway Credentials** (Stripe / Razorpay / PayPal)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/MuhammadSaad0311/Fullstackecommercewebsite.git
cd Fullstackecommercewebsite
```

2. Install dependencies:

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

### Configure Environment Variables

Create a `.env` file inside the **backend** folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

PAYMENT_SECRET_KEY=your_payment_secret
```

## ▶️ Running the Application

Start the backend server:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm start
```

Start the admin dashboard:

```bash
cd admin
npm start
```

## 📁 Project Structure

```text
Fullstackecommercewebsite/
├── admin/                  # Admin Dashboard
├── backend/                # Express API & MongoDB
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/               # React Frontend
│   ├── public/
│   ├── src/
│   └── package.json
├── README.md
└── package.json
```

## 🔒 Security Features

- JWT Authentication
- Password Hashing using Bcrypt
- Protected API Routes
- Secure Payment Processing
- Environment Variable Protection

## 🚀 Future Enhancements

- ⭐ Product Reviews & Ratings
- ❤️ Wishlist Functionality
- 🎟️ Coupon & Discount System
- 📧 Email Notifications
- 📦 Inventory Management
- 🤖 AI-Based Product Recommendations

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project, please follow these steps:

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m "Add AmazingFeature"`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

<div align="center">

### ❤️ Made with Love by **Muhammad Saad**

🌐 **GitHub:** https://github.com/MuhammadSaad0311

⭐ If you like this project, don't forget to **Star** the repository!

</div>
