# E-Commerce Store with Razorpay Payment Integration

A full-stack e-commerce application with web and mobile platforms, featuring Razorpay payment gateway with QR code support.

## 🚀 Features

- **Web Application** (React + TypeScript + Vite)
- **Mobile Application** (React Native + Expo)
- **Backend API** (Node.js + Express + MongoDB)
- **Payment Gateway** - Razorpay integration with UPI, Cards, Net Banking, and QR Code
- **User Authentication** - JWT-based authentication
- **Product Management** - Browse, search, and filter products
- **Shopping Cart** - Add, remove, and update quantities
- **Order Management** - Track order status and history
- **QR Code Payments** - Generate and scan QR codes for payments

## 📁 Project Structure

```
STORE/
├── backend/          # Node.js Express API
│   ├── src/
│   │   ├── models/   # MongoDB models
│   │   ├── routes/   # API routes
│   │   ├── middleware/
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
├── web/              # React web application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
└── mobile/           # React Native mobile app
    ├── src/
    │   ├── screens/
    │   ├── context/
    │   └── services/
    ├── App.tsx
    ├── app.json
    └── package.json
```

## 🛠️ Technology Stack

### Backend
- Node.js & Express
- TypeScript
- MongoDB & Mongoose
- Razorpay SDK
- JWT Authentication
- QR Code generation

### Web
- React 18
- TypeScript
- Vite
- React Router
- Axios
- React QR Code

### Mobile
- React Native
- Expo
- TypeScript
- React Navigation
- Expo Camera (QR Scanner)
- AsyncStorage

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- Razorpay account for payment integration
- Expo CLI for mobile development

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
cd /Users/ashokkumarsankar/Desktop/VSC/STORE
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file with your configuration:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/ecommerce
# JWT_SECRET=your_jwt_secret_key_here
# RAZORPAY_KEY_ID=your_razorpay_key_id
# RAZORPAY_KEY_SECRET=your_razorpay_key_secret
# NODE_ENV=development

# Build TypeScript
npm run build

# Start development server
npm run dev
```

The backend will run on http://localhost:5000

### 3. Web Application Setup

```bash
cd ../web

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file:
# VITE_API_URL=http://localhost:5000/api
# VITE_RAZORPAY_KEY_ID=your_razorpay_key_id

# Start development server
npm run dev
```

The web app will run on http://localhost:3000

### 4. Mobile Application Setup

```bash
cd ../mobile

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file:
# API_URL=http://YOUR_LOCAL_IP:5000/api
# RAZORPAY_KEY_ID=your_razorpay_key_id

# Start Expo development server
npm start

# Options:
# Press 'a' for Android
# Press 'i' for iOS (macOS only)
# Press 'w' for web
```

## 🔑 Razorpay Setup

1. Sign up at [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Get your API keys from Settings > API Keys
3. For testing, use Test Mode keys
4. Add keys to .env files in backend, web, and mobile

### Test Cards (Test Mode)
- Card Number: 4111 1111 1111 1111
- CVV: Any 3 digits
- Expiry: Any future date
- Name: Any name

## 📱 Mobile App - Important Notes

### Network Configuration
For the mobile app to connect to your local backend:

1. Find your local IP address:
   ```bash
   # On macOS/Linux
   ifconfig | grep "inet "
   
   # On Windows
   ipconfig
   ```

2. Update mobile/.env:
   ```
   API_URL=http://YOUR_LOCAL_IP:5000/api
   ```

3. Ensure your phone and computer are on the same WiFi network

### Camera Permissions
The QR scanner requires camera permissions. The app will request permissions on first use.

## 🗄️ Database Setup

### MongoDB Local Installation

**macOS (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
sudo apt install mongodb
sudo systemctl start mongodb
```

### MongoDB Cloud (Atlas)

1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string
4. Update MONGODB_URI in backend/.env

### Sample Data

You can add sample products using the API:

```bash
# Create a product (requires authentication)
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Sample Product",
    "description": "This is a sample product",
    "price": 999,
    "category": "Electronics",
    "image": "https://via.placeholder.com/300",
    "stock": 10
  }'
```

## 🚀 Running in Production

### Backend
```bash
cd backend
npm run build
npm start
```

### Web
```bash
cd web
npm run build
# Deploy the 'dist' folder to your hosting service
```

### Mobile
```bash
cd mobile
# Build for Android
expo build:android

# Build for iOS (macOS only)
expo build:ios
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status

### Payment
- `POST /api/payment/create-order` - Create Razorpay order
- `POST /api/payment/generate-qr` - Generate payment QR code
- `POST /api/payment/verify` - Verify payment
- `POST /api/payment/failed` - Mark payment as failed

## 🔐 Security Notes

- Never commit .env files
- Use strong JWT secrets
- Keep Razorpay keys secure
- Enable HTTPS in production
- Implement rate limiting
- Validate all user inputs
- Use helmet.js for security headers

## 🐛 Troubleshooting

### Backend Issues
- **MongoDB connection failed**: Check if MongoDB is running
- **Port already in use**: Change PORT in .env

### Web Issues
- **CORS errors**: Ensure backend CORS is configured correctly
- **API not reachable**: Check VITE_API_URL in .env

### Mobile Issues
- **Cannot connect to backend**: Verify API_URL uses local IP, not localhost
- **Camera not working**: Check app.json permissions
- **Expo issues**: Run `expo doctor` to diagnose

## 📦 Building for Production

### Environment Variables
Create production .env files with production URLs and keys.

### Web Deployment
Deploy to Vercel, Netlify, or any static hosting:
```bash
cd web
npm run build
# Upload 'dist' folder
```

### Backend Deployment
Deploy to Heroku, AWS, or DigitalOcean:
- Set environment variables
- Use process manager (PM2)
- Enable HTTPS

### Mobile Publishing
- Build APK/IPA files
- Submit to Google Play Store / Apple App Store
- Follow platform guidelines

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Support

For issues and questions:
- Check troubleshooting section
- Review Razorpay documentation
- Check MongoDB connection
- Verify all environment variables

## 🎯 Next Steps

1. Add product images upload
2. Implement product search
3. Add product reviews
4. Create admin dashboard
5. Add email notifications
6. Implement wishlist
7. Add product categories filter
8. Implement discount coupons
9. Add shipping tracking
10. Create analytics dashboard

---

**Happy Coding! 🚀**
