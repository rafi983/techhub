# 🖥️ TechHub - Premium Tech E-Commerce Platform

![TechHub Banner](https://img.shields.io/badge/TechHub-E--Commerce-rose?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.0-blue?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green?style=flat-square&logo=node.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.17-38B2AC?style=flat-square&logo=tailwind-css)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=flat-square&logo=sqlite)

A modern, full-stack e-commerce platform for premium tech products including desktops, laptops, and workstations. Built with React, Node.js, Express, and SQLite with a beautiful, responsive UI powered by Tailwind CSS.

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Frontend Features](#-frontend-features)
- [Backend Features](#-backend-features)
- [Database Schema](#-database-schema)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🛍️ User Features
- **Product Browsing**: View all tech products with detailed information
- **Advanced Filtering**: Filter by category, price range, and ratings
- **Search Functionality**: Real-time product search with debouncing
- **Sorting Options**: Sort by newest, oldest, price (low to high, high to low)
- **Shopping Cart**: Add/remove items, update quantities, view cart total
- **Responsive Design**: Seamless experience across desktop, tablet, and mobile
- **Image Gallery**: High-quality product images with optimized loading

### 🔧 Admin Features
- **Product Management**: Add, edit, and delete products
- **Image Upload**: Support for multiple image formats (WEBP, JPEG, PNG, AVIF)
- **Category Management**: Organize products by categories
- **Order Management**: Track and manage customer orders
- **Inventory Control**: Manage stock levels

---

## 🚀 Tech Stack

### Frontend
- **React 19.2.0** - Modern UI library with hooks
- **Vite 7.2.4** - Lightning-fast build tool and dev server
- **Tailwind CSS 4.1.17** - Utility-first CSS framework
- **React Context API** - State management for cart and navigation
- **Fetch API** - HTTP requests to backend

### Backend
- **Node.js** - JavaScript runtime
- **Express 5.1.0** - Web application framework
- **Sequelize 6.37.7** - ORM for database operations
- **SQLite3 5.1.7** - Embedded database
- **Multer 2.0.2** - File upload middleware
- **CORS 2.8.5** - Cross-origin resource sharing

### Development Tools
- **ESLint** - Code linting and quality
- **Nodemon** - Auto-restart server on changes
- **Postman** - API testing and documentation

---

## 📁 Project Structure

```
techhub/
├── backend/                      # Backend server
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js       # Database configuration
│   │   ├── controllers/          # Route controllers
│   │   │   ├── cartController.js
│   │   │   ├── categoryController.js
│   │   │   ├── orderController.js
│   │   │   └── productController.js
│   │   ├── middlewares/          # Custom middleware
│   │   │   ├── errorHandler.js
│   │   │   └── upload.js         # Multer file upload config
│   │   ├── models/               # Sequelize models
│   │   │   ├── Cart.js
│   │   │   ├── Category.js
│   │   │   ├── Order.js
│   │   │   ├── Product.js
│   │   │   └── index.js
│   │   ├── routes/               # API routes
│   │   │   ├── cartRoutes.js
│   │   │   ├── categoryRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── productRoutes.js
│   │   └── app.js                # Express app configuration
│   ├── docs/                     # API documentation
│   │   ├── Cart.md
│   │   ├── Category.md
│   │   └── Products.md
│   ├── uploads/                  # Product images storage
│   ├── database.sqlite           # SQLite database file
│   ├── index.js                  # Server entry point
│   ├── seed_categories.js        # Seed categories data
│   ├── seed_products.js          # Seed products data
│   ├── product_image_uploader.html
│   └── package.json
│
├── src/                          # Frontend source
│   ├── assets/                   # Static assets
│   ├── components/               # React components
│   │   ├── CartItem.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── ProductCard.jsx
│   ├── context/                  # React Context providers
│   │   ├── CartContext.jsx
│   │   └── NavigationContext.jsx
│   ├── pages/                    # Page components
│   │   ├── Cart.jsx
│   │   └── Home.jsx
│   ├── services/                 # API service layer
│   │   └── api.js                # HTTP requests to backend
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # React entry point
│   ├── App.css                   # Component styles
│   └── index.css                 # Global styles & Tailwind
│
├── public/                       # Static public files
├── index.html                    # HTML template
├── vite.config.js                # Vite configuration
├── eslint.config.js              # ESLint configuration
├── package.json                  # Frontend dependencies
└── README.md                     # This file
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (v7 or higher) - Comes with Node.js
- **Git** - [Download](https://git-scm.com/)

Check your installations:
```bash
node --version
npm --version
git --version
```

---

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd techhub
```

### 2. Backend Setup

#### Install Backend Dependencies
```bash
cd backend
npm install
```

#### Seed the Database (Optional)
Populate the database with sample categories and products:

```bash
# Seed categories first
node seed_categories.js

# Then seed products
node seed_products.js
```

This will create:
- 5 categories (Laptops, Desktops, Workstations, Accessories, Monitors)
- 19 sample products with realistic data

### 3. Frontend Setup

#### Install Frontend Dependencies
```bash
cd ..
npm install
```

---

## 🏃 Running the Application

You need to run both the **backend** and **frontend** servers simultaneously.

### Option 1: Using Two Terminal Windows

#### Terminal 1 - Start Backend Server
```bash
cd backend
npm run dev
```
✅ Backend will run on: `http://localhost:9000`

#### Terminal 2 - Start Frontend Server
```bash
npm run dev
```
✅ Frontend will run on: `http://localhost:5173` (or next available port)

### Option 2: Using PowerShell (Windows)
```powershell
# Start backend in background
Start-Process powershell -ArgumentList "cd backend; npm run dev"

# Start frontend
npm run dev
```

### Verify Setup
1. Backend API: Visit `http://localhost:9000/products` - should return product JSON
2. Frontend App: Visit `http://localhost:5173` - should display the TechHub homepage

---

## 📚 API Documentation

### Base URL
```
http://localhost:9000
```

### Available Endpoints

#### Products
- `GET /products` - Get all products (with optional sorting/filtering)
- `GET /products/:id` - Get single product by ID
- `GET /products/search?q={query}` - Search products
- `GET /products/filter?category={name}&minPrice={min}&maxPrice={max}&minRating={rating}` - Filter products
- `POST /products` - Create new product (with image upload)
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

#### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create new category

#### Cart
- `GET /cart` - Get all cart items
- `POST /cart` - Add item to cart
- `PUT /cart/:id` - Update cart item quantity
- `DELETE /cart/:id` - Remove item from cart
- `DELETE /cart` - Clear entire cart

#### Orders
- `GET /orders` - Get all orders
- `POST /orders` - Create new order

### Detailed Documentation
For detailed API documentation with request/response examples, see:
- [Products API Documentation](backend/docs/Products.md)
- [Categories API Documentation](backend/docs/Category.md)
- [Cart API Documentation](backend/docs/Cart.md)

Or view the interactive Postman documentation:
🔗 [Postman API Docs](https://documenter.getpostman.com/view/9649334/2sB3dJyroP)

---

## 🎨 Frontend Features

### Components

#### **Navbar** (`components/Navbar.jsx`)
- Logo and branding
- Cart icon with item count badge
- Navigation between Home and Cart pages
- Responsive mobile menu

#### **ProductCard** (`components/ProductCard.jsx`)
- Product image with lazy loading
- Title, price, and rating display
- Category badge
- "Add to Cart" button with loading state
- Stock availability indicator

#### **CartItem** (`components/CartItem.jsx`)
- Product thumbnail and details
- Quantity controls (+/- buttons)
- Price calculation
- Remove item button

#### **Footer** (`components/Footer.jsx`)
- Copyright information
- Social links
- Brand information

### Pages

#### **Home** (`pages/Home.jsx`)
- Hero section with banner
- Search bar with debounced search
- Sidebar filters (category, price range, rating)
- Product grid with sorting options
- Loading skeletons
- Empty state handling

#### **Cart** (`pages/Cart.jsx`)
- Cart items list
- Quantity management
- Subtotal calculation
- Checkout button
- Empty cart state

### Context Providers

#### **CartContext** (`context/CartContext.jsx`)
Manages global cart state:
- `cartItems` - Array of cart items
- `cartCount` - Total number of items
- `addToCart(product)` - Add product to cart
- `removeFromCart(itemId)` - Remove item from cart
- `updateCartItemQuantity(itemId, quantity)` - Update quantity
- `clearCart()` - Remove all items

#### **NavigationContext** (`context/NavigationContext.jsx`)
Manages page navigation:
- `currentPage` - Current active page
- `navigateTo(page)` - Navigate to different page

### Services

#### **API Service** (`services/api.js`)
Centralized API communication layer:
- `fetchProducts(params)` - Get products with filters
- `searchProducts(query)` - Search products
- `filterProducts(params)` - Filter products
- `fetchCategories()` - Get categories
- `fetchCartItems()` - Get cart items
- `addToCart(productId, quantity)` - Add to cart
- `updateCartItem(cartItemId, quantity)` - Update cart
- `removeFromCart(cartItemId)` - Remove from cart
- `clearCart()` - Clear cart

---

## 🗄️ Backend Features

### Controllers

#### **Product Controller** (`controllers/productController.js`)
- List all products with sorting
- Get single product
- Search products by title/description
- Filter by category, price, rating
- Create/update/delete products
- Image upload handling

#### **Category Controller** (`controllers/categoryController.js`)
- List all categories
- Create new categories
- Category validation

#### **Cart Controller** (`controllers/cartController.js`)
- View cart items
- Add products to cart (with stock validation)
- Update item quantities
- Remove items
- Clear cart

#### **Order Controller** (`controllers/orderController.js`)
- Create orders from cart
- List all orders
- Order status management

### Models (Sequelize ORM)

#### **Product Model** (`models/Product.js`)
```javascript
{
  id: Integer (Primary Key, Auto Increment)
  title: String (Required)
  price: Float (Required, >= 0)
  description: Text
  category: String
  image: String (URL/Path)
  rating_rate: Float (0-5)
  rating_count: Integer
  stock: Integer (>= 0)
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### **Category Model** (`models/Category.js`)
```javascript
{
  id: Integer (Primary Key, Auto Increment)
  name: String (Required, Unique)
  description: Text
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### **Cart Model** (`models/Cart.js`)
```javascript
{
  id: Integer (Primary Key, Auto Increment)
  productId: Integer (Foreign Key)
  quantity: Integer (>= 1)
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### **Order Model** (`models/Order.js`)
```javascript
{
  id: Integer (Primary Key, Auto Increment)
  items: JSON (Array of products)
  totalAmount: Float
  status: String (pending/completed/cancelled)
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Middleware

#### **Error Handler** (`middlewares/errorHandler.js`)
Global error handling middleware that catches and formats errors

#### **Upload Middleware** (`middlewares/upload.js`)
Multer configuration for product image uploads:
- Supports: JPEG, PNG, WEBP, AVIF
- Storage: `backend/uploads/` directory
- Filename: Timestamp + random number + extension

---

## 🗃️ Database Schema

### SQLite Database: `backend/database.sqlite`

The application uses SQLite with Sequelize ORM. The database is automatically created when you first run the backend server.

### Relationships
- **Cart → Product**: Many-to-One (Cart items reference Products)
- **Order → Products**: One-to-Many (Orders contain multiple Products as JSON)

---

## 🐛 Troubleshooting

### Issue: "No products found" on frontend

**Causes:**
1. Backend server not running
2. Database not seeded
3. CORS issues
4. Port conflicts

**Solutions:**
```bash
# 1. Verify backend is running
curl http://localhost:9000/products

# 2. Check if database has products
cd backend
node seed_categories.js
node seed_products.js

# 3. Restart both servers
# Kill all Node processes and restart
```

### Issue: "Cannot find module" errors

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# For backend
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port already in use

**Solution:**
```bash
# Windows (PowerShell)
# Kill process on port 9000
Get-Process -Id (Get-NetTCPConnection -LocalPort 9000).OwningProcess | Stop-Process

# Kill process on port 5173
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process
```

### Issue: Images not loading

**Causes:**
1. Images not in `backend/uploads/` directory
2. Incorrect image paths in database
3. CORS not allowing image access

**Solutions:**
1. Ensure backend serves static files: `app.use('/uploads', express.static('uploads'))`
2. Use product image uploader: Open `backend/product_image_uploader.html`
3. Check image URLs in database match file paths

### Issue: Cart not updating

**Solution:**
- Check browser console for errors
- Verify backend API responds: `http://localhost:9000/cart`
- Clear browser cache and localStorage
- Check CartContext is properly wrapped around components

---

## 🔑 Key Features Implementation

### 1. Client-Side Sorting
Products are sorted on the client-side for instant feedback:
- **Newest**: Sort by `createdAt` descending
- **Oldest**: Sort by `createdAt` ascending
- **Price: Low to High**: Sort by `price` ascending
- **Price: High to Low**: Sort by `price` descending

### 2. Search with Debouncing
Search requests are debounced by 500ms to prevent excessive API calls while typing.

### 3. Cart Management
- Real-time cart count updates
- Stock validation before adding
- Persistent cart state using React Context
- Optimistic UI updates

### 4. Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly UI elements
- Optimized images for different screen sizes

---

## 🚢 Deployment

### Backend Deployment (Example: Heroku)

```bash
cd backend
heroku create techhub-backend
git init
git add .
git commit -m "Initial backend"
git push heroku main
```

### Frontend Deployment (Example: Vercel)

```bash
npm run build
vercel --prod
```

Update `API_BASE_URL` in `src/services/api.js` to your deployed backend URL.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

**WALTON**
- GitHub: [@yourusername](https://github.com/yourusername)

---

## 🙏 Acknowledgments

- Product images from various tech manufacturers
- Icons and design inspiration from modern e-commerce platforms
- TailwindCSS for the amazing utility-first CSS framework
- React team for the incredible UI library

---

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the [API Documentation](#-api-documentation)
3. Open an issue on GitHub

---

**Happy Coding! 🚀**
