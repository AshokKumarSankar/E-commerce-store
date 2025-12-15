# 🚀 Quick Start Guide

Get your e-commerce store up and running in minutes!

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v18+) - Check with: `node --version`
- ✅ MongoDB - Local or cloud instance
- ✅ Razorpay account (for payments)
- ✅ Expo CLI (for mobile) - Install with: `npm install -g expo-cli`

## 🎯 3-Step Setup

### Step 1: Configure Environment Variables

#### Backend (.env)
```bash
cd backend
nano .env
```

Update with your credentials:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=my_super_secret_jwt_key_12345
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
NODE_ENV=development
```

#### Web (.env)
```bash
cd ../web
nano .env
```

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

#### Mobile (.env)
```bash
cd ../mobile
nano .env
```

**Important:** Use your local IP, not localhost!
```env
API_URL=http://192.168.1.XXX:5000/api
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

Find your IP:
- Mac/Linux: `ifconfig | grep "inet "`
- Windows: `ipconfig`

### Step 2: Start MongoDB

```bash
# Mac (Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongodb

# Or use MongoDB Atlas (cloud)
# Get connection string and update MONGODB_URI
```

### Step 3: Launch Applications

Open 3 terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend running on http://localhost:5000

**Terminal 2 - Web App:**
```bash
cd web
npm run dev
```
✅ Web app running on http://localhost:3000

**Terminal 3 - Mobile App:**
```bash
cd mobile
npm start
```
✅ Then scan QR code with Expo Go app

## 🎉 You're Done!

### Access Your Store:
- 🌐 **Web**: http://localhost:3000
- 📱 **Mobile**: Scan QR code in Expo Go app
- 🔧 **API**: http://localhost:5000/health

## 🧪 Test the Application

### 1. Register a User
- Open web or mobile app
- Click Register
- Create an account

### 2. Add Sample Products
You'll need to add products via API (or create an admin dashboard):

```bash
# First, register and login to get a token
# Then create a product:
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "iPhone 15 Pro",
    "description": "Latest iPhone with amazing features",
    "price": 999,
    "category": "Electronics",
    "image": "https://via.placeholder.com/300",
    "stock": 10
  }'
```

### 3. Test Shopping Flow
1. Browse products
2. Add to cart
3. Proceed to checkout
4. Complete payment with Razorpay

### 4. Test Razorpay (Test Mode)

Use these test credentials:
- **Card Number**: 4111 1111 1111 1111
- **CVV**: Any 3 digits
- **Expiry**: Any future date
- **OTP**: 123456

## 🔍 Troubleshooting

### Backend won't start?
```bash
# Check if MongoDB is running
mongo --eval "db.version()"

# Check if port 5000 is available
lsof -i :5000

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Web app can't connect to API?
- Verify backend is running on port 5000
- Check VITE_API_URL in web/.env
- Check browser console for errors

### Mobile app can't connect?
- ✅ Use your **local IP address**, not localhost
- ✅ Ensure phone and computer on **same WiFi**
- ✅ Check API_URL in mobile/.env
- Check firewall isn't blocking port 5000

### MongoDB connection failed?
```bash
# Start MongoDB
brew services start mongodb-community  # Mac
sudo systemctl start mongodb           # Linux

# Or use MongoDB Atlas cloud database
```

## 📝 Common Commands

### Backend
```bash
npm run dev      # Development with hot reload
npm run build    # Build for production
npm start        # Run production build
```

### Web
```bash
npm run dev      # Development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Mobile
```bash
npm start        # Start Expo dev server
npm run android  # Open Android emulator
npm run ios      # Open iOS simulator (Mac only)
```

## 🔐 Get Razorpay Keys

1. Sign up at https://dashboard.razorpay.com/
2. Go to Settings → API Keys
3. Generate Test Keys
4. Copy Key ID and Key Secret
5. Update .env files

## 🎨 Customize Your Store

Edit these files to customize:
- `web/src/index.css` - Web styling
- `mobile/src/screens/*.tsx` - Mobile screens
- `backend/src/models/*.ts` - Database schemas

## 📚 Learn More

- [Full README](./README.md) - Complete documentation
- [Razorpay Docs](https://razorpay.com/docs/)
- [React Docs](https://react.dev/)
- [React Native Docs](https://reactnative.dev/)
- [Express Docs](https://expressjs.com/)

## 💡 Tips

1. **Keep terminals open** - Each service needs its own terminal
2. **Check logs** - Errors will appear in terminal output
3. **Use test mode** - Razorpay test mode for development
4. **Hot reload** - Changes auto-reload in dev mode
5. **Clear cache** - `npm cache clean --force` if issues persist

## 🆘 Still Stuck?

1. Check all environment variables are set
2. Verify MongoDB is running
3. Ensure all dependencies are installed
4. Check firewall settings
5. Review terminal logs for errors

---

**Happy Building! 🚀**

Need help? Check the [README.md](./README.md) for detailed documentation.
