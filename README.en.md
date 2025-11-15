# yygh_qd - Shangyitong Medical Appointment System Learning Project

## Project Overview

This is a comprehensive online medical appointment booking system learning project called "Shangyitong" (尚医通). The project includes a patient-facing website, an administrative backend system, and various frontend technology learning examples.

## Main Features

### 🏥 Shangyitong Appointment System (yygh-site)

**Patient Portal Features:**
- Hospital search and listing
- Hospital detailed information display
- Department browsing and selection
- Doctor schedule viewing
- Online appointment booking
- Patient information management
- Order management (create, view, cancel)
- WeChat login integration
- User profile center

**Tech Stack:**
- Nuxt.js 2.0.0 (Vue.js SSR framework)
- Element UI 2.15.14
- Axios 0.21.1
- Vue-QRiously (QR code generation)
- JS-Cookie 3.0.5

### 🔧 Admin Management System (vue-admin-template-master)

**Administrator Features:**
- Hospital information management
- Hospital online status control
- Department management
- Doctor schedule management
- User information management
- Order statistics and analysis
- Data dictionary management
- Permission control and user authentication

**Tech Stack:**
- Vue.js 2.5.17
- Element UI 2.12.0
- Vue Router 3.0.1
- Vuex 3.0.1
- Axios 0.18.0
- ECharts 4.1.0

### 📚 Learning Example Modules

The project also includes multiple frontend technology learning examples:

- **demo/** - Basic HTML examples
- **es6/** - ES6 syntax learning examples
- **nodejs/** - Node.js basic examples
- **vue/** - Vue.js learning examples (data binding, event handling, lifecycle, etc.)
- **npmDemo/** - NPM package management learning
- **moudleDemo/** - Modular development examples
- **webpackDemo/** - Webpack build tool learning

## Project Architecture

```
yygh_qd/
├── yygh-site/                    # Patient website (Nuxt.js)
│   ├── api/                      # API interface definitions
│   ├── pages/                    # Page components
│   │   ├── hospital/            # Hospital-related pages
│   │   ├── patient/             # Patient management
│   │   ├── order/               # Order management
│   │   ├── user/                # User center
│   │   └── weixin/              # WeChat integration
│   ├── components/              # Reusable components
│   ├── layouts/                 # Layout components
│   ├── store/                   # Vuex state management
│   └── utils/                   # Utility functions
│
├── vue-admin-template-master/   # Admin management system
│   └── src/
│       ├── api/                 # API interfaces
│       ├── views/               # View components
│       │   ├── hosp/           # Hospital management
│       │   ├── hospset/        # Hospital settings
│       │   ├── dict/           # Data dictionary
│       │   ├── user/           # User management
│       │   └── statistics/     # Statistical analysis
│       ├── router/              # Router configuration
│       ├── store/               # State management
│       └── utils/               # Utility functions
│
└── [Learning directories]/      # Various frontend tech learning examples
```

## Quick Start

### Prerequisites

- Node.js >= 6.0.0
- npm >= 3.0.0

### Patient Website Setup

```bash
# Navigate to project directory
cd yygh-site

# Install dependencies
npm install

# Run in development mode (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Admin System Setup

```bash
# Navigate to project directory
cd vue-admin-template-master

# Install dependencies
npm install
# Or use Taobao registry for faster download
npm install --registry=https://registry.npm.taobao.org

# Run in development mode (http://localhost:9528)
npm run dev

# Build for production
npm run build
```

## API Endpoints

### Patient Portal API
- `/api/hosp/hospital/*` - Hospital-related endpoints
- `/api/user/patient/*` - Patient management endpoints
- `/api/order/orderInfo/*` - Order management endpoints
- `/api/user/userInfo/*` - User information endpoints
- `/api/user/weixin/*` - WeChat login endpoints

### Admin Portal API
- `/admin/hosp/hospital/*` - Hospital management endpoints
- `/admin/hosp/department/*` - Department management endpoints
- `/admin/hosp/schedule/*` - Schedule management endpoints
- `/admin/cmn/dict/*` - Data dictionary endpoints
- `/admin/user/*` - User management endpoints

## Module Description

### 1. Hospital Management
- CRUD operations for hospital information
- Hospital online/offline status control
- Hospital detail display
- Hospital department structure management

### 2. Appointment Booking
- View doctor schedules by department and date
- Online appointment booking
- Appointment order management
- Cancel appointment functionality

### 3. Patient Management
- Add patient information
- Edit patient information
- Delete patient information
- Patient list display

### 4. Order System
- Create appointment orders
- View order details
- Query order list
- Track order status
- Cancel orders

### 5. User Authentication
- WeChat QR code login
- User information management
- Permission control

### 6. Statistics
- Order statistical analysis
- Data visualization (using ECharts)

## Development Guidelines

### Code Style
The project uses ESLint for code quality control:

```bash
# Run code linting
npm run lint
```

### Browser Support
- Modern browsers
- Chrome, Firefox, Safari, Edge
- IE8 and below are not supported

## Project Highlights

✅ **Separated Frontend & Backend** - Independent frontend and admin systems  
✅ **SSR Support** - Server-side rendering with Nuxt.js for better SEO and initial load  
✅ **Responsive Design** - Responsive UI based on Element UI  
✅ **Permission Control** - Complete user authentication and permission management  
✅ **WeChat Integration** - WeChat QR code login support  
✅ **Data Visualization** - Statistical display using ECharts  
✅ **Rich Learning Resources** - Multiple frontend technology learning examples included  

## Learning Path

1. **Fundamentals** - Start with `demo/`, `es6/`, `vue/` directories for basics
2. **Toolchain** - Learn build tools in `nodejs/`, `npmDemo/`, `webpackDemo/`
3. **Frontend Project** - Study the patient website implementation in `yygh-site/`
4. **Backend System** - Learn the admin system in `vue-admin-template-master/`

## Notes

- This is a learning project containing multiple independent sub-projects and examples
- Actual deployment requires backend API server configuration
- Use npm instead of cnpm for dependency installation to avoid potential issues
- Consider using Taobao npm registry for faster dependency downloads in China

## Tech Stack Summary

**Frontend Framework:** Vue.js, Nuxt.js  
**UI Framework:** Element UI  
**State Management:** Vuex  
**Routing:** Vue Router  
**HTTP Client:** Axios  
**Build Tool:** Webpack  
**Code Standard:** ESLint  
**Charts:** ECharts  
**Others:** JS-Cookie, Vue-QRiously

## License

This project is for learning and educational purposes only.

---

**Project Maintainers:** keanu (yygh-site), Pan (vue-admin-template)  
**Last Updated:** November 2025
