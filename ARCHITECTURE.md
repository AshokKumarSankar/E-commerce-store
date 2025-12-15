# 🏗️ Project Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USERS                                    │
│                                                                  │
│  ┌──────────────┐              ┌──────────────┐                │
│  │   Browser    │              │ Mobile App   │                │
│  │   (Chrome,   │              │ (iOS/Android)│                │
│  │   Safari)    │              │              │                │
│  └──────┬───────┘              └──────┬───────┘                │
└─────────┼──────────────────────────────┼────────────────────────┘
          │                              │
          │ HTTP/HTTPS                   │ HTTP/HTTPS
          │                              │
┌─────────▼──────────────────────────────▼────────────────────────┐
│                    FRONTEND LAYER                                │
│                                                                  │
│  ┌────────────────────────────┐  ┌────────────────────────────┐│
│  │      Web Application        │  │    Mobile Application      ││
│  │                             │  │                            ││
│  │  • React 18                 │  │  • React Native            ││
│  │  • TypeScript               │  │  • Expo                    ││
│  │  • Vite                     │  │  • TypeScript              ││
│  │  • React Router             │  │  • React Navigation        ││
│  │  • Axios                    │  │  • Expo Camera (QR)        ││
│  │  • React QR Code            │  │  • AsyncStorage            ││
│  │                             │  │                            ││
│  │  Pages:                     │  │  Screens:                  ││
│  │  - Home                     │  │  - Home                    ││
│  │  - Products                 │  │  - Products                ││
│  │  - Cart                     │  │  - Cart                    ││
│  │  - Checkout                 │  │  - Checkout                ││
│  │  - Orders                   │  │  - Orders                  ││
│  │  - Auth (Login/Register)    │  │  - Auth (Login/Register)   ││
│  │                             │  │  - QR Scanner              ││
│  └────────────┬────────────────┘  └────────────┬───────────────┘│
└───────────────┼────────────────────────────────┼─────────────────┘
                │                                │
                │ REST API Calls                 │ REST API Calls
                │ (JSON)                         │ (JSON)
                │                                │
┌───────────────▼────────────────────────────────▼─────────────────┐
│                     BACKEND LAYER                                │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Node.js + Express API Server                 │  │
│  │                                                            │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │                API Routes                            │ │  │
│  │  │                                                       │ │  │
│  │  │  /api/auth          - Authentication                │ │  │
│  │  │    POST /register   - Create user                   │ │  │
│  │  │    POST /login      - Login user                    │ │  │
│  │  │                                                       │ │  │
│  │  │  /api/products      - Product Management            │ │  │
│  │  │    GET /            - List all products             │ │  │
│  │  │    GET /:id         - Get product details           │ │  │
│  │  │    POST /           - Create product (admin)        │ │  │
│  │  │    PUT /:id         - Update product (admin)        │ │  │
│  │  │    DELETE /:id      - Delete product (admin)        │ │  │
│  │  │                                                       │ │  │
│  │  │  /api/orders        - Order Management              │ │  │
│  │  │    POST /           - Create order                  │ │  │
│  │  │    GET /my-orders   - Get user orders               │ │  │
│  │  │    GET /:id         - Get order details             │ │  │
│  │  │    PUT /:id/status  - Update order status           │ │  │
│  │  │                                                       │ │  │
│  │  │  /api/payment       - Payment Processing            │ │  │
│  │  │    POST /create-order  - Create Razorpay order      │ │  │
│  │  │    POST /generate-qr   - Generate QR code           │ │  │
│  │  │    POST /verify        - Verify payment             │ │  │
│  │  │    POST /failed        - Mark payment failed        │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │                                                            │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │               Middleware                             │ │  │
│  │  │  • Authentication (JWT)                              │ │  │
│  │  │  • CORS                                              │ │  │
│  │  │  • Body Parser                                       │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │                                                            │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │             Business Logic                           │ │  │
│  │  │  • User Management                                   │ │  │
│  │  │  • Product Catalog                                   │ │  │
│  │  │  • Order Processing                                  │ │  │
│  │  │  • Payment Handling                                  │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────────────────┬───────────────────────────────────┘
                               │
                               │ Mongoose ODM
                               │
┌──────────────────────────────▼───────────────────────────────────┐
│                      DATABASE LAYER                              │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    MongoDB Database                       │  │
│  │                                                            │  │
│  │  ┌────────────────┐  ┌────────────────┐  ┌──────────────┐│  │
│  │  │  Users         │  │  Products      │  │  Orders      ││  │
│  │  │                │  │                │  │              ││  │
│  │  │  • _id         │  │  • _id         │  │  • _id       ││  │
│  │  │  • name        │  │  • name        │  │  • user      ││  │
│  │  │  • email       │  │  • description │  │  • items[]   ││  │
│  │  │  • password    │  │  • price       │  │  • total     ││  │
│  │  │  • phone       │  │  • category    │  │  • payment   ││  │
│  │  │  • address     │  │  • image       │  │  • status    ││  │
│  │  │  • role        │  │  • stock       │  │  • address   ││  │
│  │  │  • createdAt   │  │  • createdAt   │  │  • createdAt ││  │
│  │  └────────────────┘  └────────────────┘  └──────────────┘│  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
                               │
                               │ SDK Integration
                               │
┌──────────────────────────────▼───────────────────────────────────┐
│                   EXTERNAL SERVICES                              │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   Razorpay Gateway                        │  │
│  │                                                            │  │
│  │  • Create Orders                                           │  │
│  │  • Process Payments                                        │  │
│  │  • UPI Integration                                         │  │
│  │  • Card Processing                                         │  │
│  │  • QR Code Generation                                      │  │
│  │  • Webhook Callbacks                                       │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Registration Flow
```
User (Web/Mobile)
    │
    ├─→ POST /api/auth/register
    │       │
    │       ├─→ Validate input
    │       ├─→ Hash password (bcrypt)
    │       ├─→ Save to MongoDB
    │       ├─→ Generate JWT token
    │       └─→ Return user + token
    │
    └─→ Store token locally
        └─→ Navigate to home
```

### 2. Shopping Flow
```
User browses products
    │
    ├─→ GET /api/products
    │       │
    │       └─→ Return product list
    │
    └─→ User adds to cart
        │
        └─→ Cart stored locally
            │
            ├─→ User proceeds to checkout
            │
            └─→ POST /api/orders (create order)
                    │
                    ├─→ Validate cart items
                    ├─→ Calculate total
                    ├─→ Save order to DB
                    │
                    └─→ Initiate payment
                            │
                            ├─→ POST /api/payment/create-order
                            │       │
                            │       └─→ Create Razorpay order
                            │
                            ├─→ User completes payment
                            │
                            └─→ POST /api/payment/verify
                                    │
                                    ├─→ Update order status
                                    └─→ Clear cart
```

### 3. QR Payment Flow
```
User at checkout
    │
    ├─→ POST /api/payment/generate-qr
    │       │
    │       ├─→ Create UPI payment string
    │       ├─→ Generate QR code image
    │       └─→ Return QR code (base64)
    │
    └─→ Display QR code
        │
        ├─→ User scans with UPI app
        │
        └─→ Payment completed on UPI app
            │
            └─→ Webhook callback from Razorpay
                    │
                    └─→ POST /api/payment/verify
                            │
                            └─→ Update order status
```

## Technology Stack Details

### Frontend Stack
```
┌─────────────────────────────┐
│   Presentation Layer         │
├─────────────────────────────┤
│ React Components             │
│ • Functional Components      │
│ • Hooks (useState, useEffect)│
│ • Context API (State Mgmt)   │
├─────────────────────────────┤
│ Routing                      │
│ • React Router (Web)         │
│ • React Navigation (Mobile)  │
├─────────────────────────────┤
│ State Management             │
│ • Context API                │
│ • Local Storage/AsyncStorage │
├─────────────────────────────┤
│ HTTP Client                  │
│ • Axios                      │
│ • Interceptors for Auth      │
├─────────────────────────────┤
│ UI Components                │
│ • Custom Components          │
│ • React Native Components    │
└─────────────────────────────┘
```

### Backend Stack
```
┌─────────────────────────────┐
│   Application Layer          │
├─────────────────────────────┤
│ Express Server               │
│ • Routing                    │
│ • Middleware                 │
│ • Error Handling             │
├─────────────────────────────┤
│ Authentication               │
│ • JWT Generation             │
│ • Password Hashing (bcrypt)  │
│ • Token Verification         │
├─────────────────────────────┤
│ Business Logic               │
│ • User Management            │
│ • Product CRUD               │
│ • Order Processing           │
├─────────────────────────────┤
│ Data Access Layer            │
│ • Mongoose Models            │
│ • Schema Validation          │
│ • Query Methods              │
├─────────────────────────────┤
│ External Integrations        │
│ • Razorpay SDK               │
│ • QR Code Generator          │
└─────────────────────────────┘
```

## Security Architecture

```
┌────────────────────────────────────────┐
│         Security Layers                 │
├────────────────────────────────────────┤
│ 1. Transport Layer                     │
│    • HTTPS (Production)                │
│    • TLS Encryption                    │
├────────────────────────────────────────┤
│ 2. Authentication Layer                │
│    • JWT Tokens                        │
│    • Token Expiration (7 days)         │
│    • Bearer Token in Headers           │
├────────────────────────────────────────┤
│ 3. Authorization Layer                 │
│    • Route Protection                  │
│    • Role-based Access (user/admin)    │
│    • Ownership Verification            │
├────────────────────────────────────────┤
│ 4. Data Layer                          │
│    • Password Hashing (bcrypt)         │
│    • MongoDB Security                  │
│    • Input Sanitization                │
├────────────────────────────────────────┤
│ 5. Application Layer                   │
│    • CORS Configuration                │
│    • Environment Variables             │
│    • API Key Protection                │
└────────────────────────────────────────┘
```

## Deployment Architecture

```
                    ┌──────────────┐
                    │   CDN/DNS    │
                    └──────┬───────┘
                           │
        ┌──────────────────┴──────────────────┐
        │                                     │
┌───────▼────────┐                  ┌─────────▼────────┐
│  Web Hosting   │                  │  App Store/Play  │
│  (Vercel/      │                  │  Store           │
│   Netlify)     │                  │                  │
└───────┬────────┘                  └─────────┬────────┘
        │                                     │
        └──────────────────┬──────────────────┘
                           │
                    ┌──────▼───────┐
                    │  Load        │
                    │  Balancer    │
                    └──────┬───────┘
                           │
        ┌──────────────────┴──────────────────┐
        │                                     │
┌───────▼────────┐                  ┌─────────▼────────┐
│  Backend       │                  │  Backend         │
│  Server 1      │                  │  Server 2        │
│  (Node.js)     │◄────────────────►│  (Node.js)       │
└───────┬────────┘                  └─────────┬────────┘
        │                                     │
        └──────────────────┬──────────────────┘
                           │
        ┌──────────────────┴──────────────────┐
        │                                     │
┌───────▼────────┐                  ┌─────────▼────────┐
│  MongoDB       │                  │  Razorpay API    │
│  (Atlas)       │                  │                  │
└────────────────┘                  └──────────────────┘
```

---

**Architecture Notes:**
- ✅ RESTful API design
- ✅ Stateless authentication (JWT)
- ✅ Horizontal scalability
- ✅ Separation of concerns
- ✅ Modular codebase
