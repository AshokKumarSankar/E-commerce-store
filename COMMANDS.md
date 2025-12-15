# 📝 Commands Cheatsheet

Quick reference for all common commands.

## 🚀 Starting Services

### Start All (3 Terminals)
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Web  
cd web && npm run dev

# Terminal 3 - Mobile
cd mobile && npm start
```

### One-Line Starters
```bash
# Backend only
(cd backend && npm run dev)

# Web only
(cd web && npm run dev)

# Mobile only
(cd mobile && npm start)
```

## 📦 Installation

### Fresh Install
```bash
# All projects
npm install --prefix backend && npm install --prefix web && npm install --prefix mobile

# Individual
cd backend && npm install
cd web && npm install
cd mobile && npm install
```

### Clean Install
```bash
# Remove and reinstall
rm -rf backend/node_modules backend/package-lock.json
rm -rf web/node_modules web/package-lock.json
rm -rf mobile/node_modules mobile/package-lock.json

npm install --prefix backend
npm install --prefix web
npm install --prefix mobile
```

## 🗄️ Database

### MongoDB Commands
```bash
# Start MongoDB (Mac)
brew services start mongodb-community

# Start MongoDB (Linux)
sudo systemctl start mongodb

# Stop MongoDB (Mac)
brew services stop mongodb-community

# Check status
brew services list | grep mongodb

# Connect to MongoDB shell
mongo

# Check databases
mongo --eval "show dbs"
```

### Seed Data
```bash
# Add sample products
cd backend && node seed.js

# Clear and reseed
mongo ecommerce --eval "db.products.deleteMany({})" && node seed.js
```

## 🔧 Development

### Backend
```bash
cd backend

# Development mode (hot reload)
npm run dev

# Build TypeScript
npm run build

# Run production build
npm start

# Check for errors
npm run build && echo "✅ Build successful"
```

### Web
```bash
cd web

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Mobile
```bash
cd mobile

# Start development server
npm start

# Clear cache and start
npm start --clear

# Run on Android
npm run android

# Run on iOS (Mac only)
npm run ios

# Run on web
npm run web
```

## 🔍 Debugging

### Check Ports
```bash
# Check if port 5000 is in use (Backend)
lsof -i :5000

# Check if port 3000 is in use (Web)
lsof -i :3000

# Kill process on port
lsof -ti:5000 | xargs kill
```

### View Logs
```bash
# Backend logs
cd backend && npm run dev 2>&1 | tee backend.log

# Web logs  
cd web && npm run dev 2>&1 | tee web.log

# Expo logs
cd mobile && npx expo start --dev-client 2>&1 | tee mobile.log
```

### Test API
```bash
# Health check
curl http://localhost:5000/health

# Get products
curl http://localhost:5000/api/products

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## 🌐 Network

### Find Local IP
```bash
# Mac/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Mac (shorter)
ipconfig getifaddr en0

# Linux (shorter)
hostname -I | awk '{print $1}'
```

### Test Backend from Mobile
```bash
# Replace with your IP
curl http://192.168.1.XXX:5000/health
```

## 📱 Mobile Specific

### Expo Commands
```bash
cd mobile

# Start with clear cache
expo start --clear

# Open in Expo Go
expo start --tunnel

# Build APK (Android)
expo build:android

# Build IPA (iOS)
expo build:ios

# Check Expo doctor
expo doctor

# Update Expo
expo upgrade
```

### Camera Permissions
```bash
# Reset app data (iOS Simulator)
xcrun simctl shutdown all && xcrun simctl erase all

# Clear Android cache
adb shell pm clear host.exp.exponent
```

## 🧪 Testing

### API Testing
```bash
# Create test user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test User",
    "email":"test@example.com",
    "password":"password123",
    "phone":"1234567890"
  }'

# Add product (requires auth token)
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name":"Test Product",
    "description":"Test description",
    "price":999,
    "category":"Test",
    "image":"https://via.placeholder.com/300",
    "stock":10
  }'
```

## 🔐 Environment

### Quick Setup
```bash
# Copy example files
cp backend/.env.example backend/.env
cp web/.env.example web/.env
cp mobile/.env.example mobile/.env

# Edit files
nano backend/.env
nano web/.env
nano mobile/.env
```

### Check Environment
```bash
# Backend
cd backend && cat .env

# Web
cd web && cat .env

# Mobile
cd mobile && cat .env
```

## 🛠️ Troubleshooting

### Reset Everything
```bash
# Kill all processes
killall node

# Clear all caches
npm cache clean --force
rm -rf backend/node_modules backend/package-lock.json
rm -rf web/node_modules web/package-lock.json
rm -rf mobile/node_modules mobile/package-lock.json

# Reinstall
cd backend && npm install
cd ../web && npm install
cd ../mobile && npm install
```

### Fix Common Issues
```bash
# MongoDB not starting
brew services restart mongodb-community

# Port conflict
lsof -ti:5000 | xargs kill

# Expo cache issues
cd mobile && expo start --clear

# Node modules issues
rm -rf node_modules package-lock.json && npm install
```

## 📊 Production

### Build All
```bash
# Backend
cd backend && npm run build

# Web
cd web && npm run build

# Mobile (requires Expo account)
cd mobile && expo build:android
cd mobile && expo build:ios
```

### Deploy
```bash
# Backend (example with PM2)
cd backend
npm run build
pm2 start dist/server.js --name ecommerce-api

# Web (copy build folder to server)
cd web
npm run build
# Upload 'dist' folder to hosting

# Mobile (submit to stores)
# Follow platform-specific guidelines
```

## 📋 Maintenance

### Update Dependencies
```bash
# Check outdated packages
npm outdated --prefix backend
npm outdated --prefix web
npm outdated --prefix mobile

# Update all
npm update --prefix backend
npm update --prefix web
npm update --prefix mobile
```

### Database Maintenance
```bash
# Backup database
mongodump --db ecommerce --out ./backup

# Restore database
mongorestore --db ecommerce ./backup/ecommerce

# Drop database
mongo ecommerce --eval "db.dropDatabase()"
```

## 💡 Useful Aliases

Add to your `~/.zshrc` or `~/.bashrc`:

```bash
# Store commands
alias store-backend="cd ~/Desktop/VSC/STORE/backend && npm run dev"
alias store-web="cd ~/Desktop/VSC/STORE/web && npm run dev"
alias store-mobile="cd ~/Desktop/VSC/STORE/mobile && npm start"
alias store-seed="cd ~/Desktop/VSC/STORE/backend && node seed.js"

# Quick navigation
alias cdstore="cd ~/Desktop/VSC/STORE"
alias cdback="cd ~/Desktop/VSC/STORE/backend"
alias cdweb="cd ~/Desktop/VSC/STORE/web"
alias cdmob="cd ~/Desktop/VSC/STORE/mobile"
```

Reload: `source ~/.zshrc`

## 🎯 Quick Actions

### Daily Development
```bash
# Morning startup
brew services start mongodb-community
cdstore
store-backend & store-web & store-mobile

# Add test data
store-seed

# Check everything works
curl http://localhost:5000/health
open http://localhost:3000
```

### End of Day
```bash
# Stop all services
killall node
brew services stop mongodb-community
```

---

**Keep this handy! 📌**

Save as bookmark or print for quick reference.
