# Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory, built with Node.js/TypeScript, MongoDB, and React. This project demonstrates Test-Driven Development (TDD), clean coding practices, and modern development workflows.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [My AI Usage](#my-ai-usage)
- [License](#license)

## ✨ Features

### Backend
- **User Authentication**: JWT-based authentication with role-based access control (User/Admin)
- **Sweet Management**: Full CRUD operations for sweets
- **Search & Filter**: Search sweets by name, category, and price range
- **Inventory Management**: Purchase and restock functionality
- **Comprehensive Testing**: Unit and integration tests with high coverage

### Frontend
- **Modern UI**: Beautiful, responsive design with gradient themes
- **User Authentication**: Login and registration forms
- **Dashboard**: Display all sweets with real-time updates
- **Search & Filter**: Advanced search functionality
- **Admin Panel**: Full CRUD operations for admin users
- **Purchase System**: One-click purchase with stock validation

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: express-validator
- **Testing**: Jest with Supertest

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Styling**: CSS3 with modern gradients

## 📁 Project Structure

```
sweet-shop/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── contexts/       # React context providers
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service functions
│   │   └── ...
│   └── package.json
├── src/                    # Backend source code
│   ├── __tests__/          # Test files
│   ├── config/             # Configuration files
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Express middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   └── server.ts           # Application entry point
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd sweet-shop
```

### 2. Backend Setup

1. Install backend dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

3. Make sure MongoDB is running:
   - **Local MongoDB**: Start your local MongoDB service
   - **MongoDB Atlas**: Update `MONGODB_URI` in `.env` with your Atlas connection string

### 3. Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install frontend dependencies:
```bash
npm install
```

## ▶️ Running the Application

### Development Mode

1. **Start the backend server** (from root directory):
```bash
npm run dev
```
The backend will run on `http://localhost:3000`

2. **Start the frontend development server** (from client directory):
```bash
cd client
npm run dev
```
The frontend will run on `http://localhost:5173`

### Production Mode

1. **Build the backend**:
```bash
npm run build
npm start
```

2. **Build the frontend**:
```bash
cd client
npm run build
npm run preview
```

## 🧪 Testing

### Run Backend Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Coverage

The test suite includes:
- Authentication tests (register, login, validation)
- Sweet CRUD operation tests
- Search and filter tests
- Inventory management tests (purchase, restock)
- Authorization tests (admin-only endpoints)

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Sweets (Protected - Requires JWT)
- `POST /api/sweets` - Create a new sweet
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search` - Search sweets (query params: name, category, minPrice, maxPrice)
- `PUT /api/sweets/:id` - Update a sweet
- `DELETE /api/sweets/:id` - Delete a sweet (Admin only)

### Inventory (Protected - Requires JWT)
- `POST /api/sweets/:id/purchase` - Purchase a sweet (decreases quantity)
- `POST /api/sweets/:id/restock` - Restock a sweet (Admin only, increases quantity)

### Example API Request

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get all sweets (with token)
curl -X GET http://localhost:3000/api/sweets \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📸 Screenshots

### Login Page
The login page features a modern gradient background with a clean, centered form.

### Dashboard
The dashboard displays all sweets in a responsive grid layout with:
- Search and filter functionality
- Purchase buttons (disabled when out of stock)
- Admin controls for CRUD operations

### Admin Features
Admin users can:
- Create new sweets
- Edit existing sweets
- Delete sweets
- Restock inventory

## 🤖 My AI Usage

### AI Tools Used

I used **Cursor AI** (powered by Claude) extensively throughout the development of this project. This AI assistant was instrumental in accelerating the development process while maintaining code quality.

### How I Used AI

1. **Project Structure Setup**
   - Used AI to generate the initial project structure for both backend and frontend
   - Asked for recommendations on folder organization and best practices

2. **Boilerplate Code Generation**
   - Generated Express.js route handlers and controllers
   - Created Mongoose models with proper TypeScript typing
   - Generated React component templates with TypeScript interfaces

3. **Test Writing**
   - Used AI to generate comprehensive test cases following TDD principles
   - Asked for test scenarios covering edge cases and error handling
   - Generated test setup and teardown code

4. **Code Refactoring**
   - Used AI suggestions to improve code organization
   - Refactored validation middleware for better error handling
   - Optimized React component structure

5. **Documentation**
   - Generated API endpoint documentation
   - Created comprehensive README structure
   - Asked for best practices in documenting TypeScript projects

6. **Debugging**
   - Used AI to identify and fix TypeScript type errors
   - Resolved async/await issues in API calls
   - Fixed React state management problems

7. **Styling Assistance**
   - Generated CSS for modern, responsive UI components
   - Asked for gradient color schemes and design suggestions
   - Created mobile-responsive layouts

### Reflection on AI Impact

**Positive Impacts:**
- **Speed**: Development was significantly faster, especially for boilerplate code
- **Learning**: AI explanations helped me understand best practices better
- **Consistency**: AI helped maintain consistent coding patterns across the project
- **Error Prevention**: AI caught potential bugs before they became issues

**Challenges:**
- **Over-reliance**: Had to be careful not to blindly accept AI suggestions
- **Context Switching**: Sometimes needed to provide more context for better suggestions
- **Code Review**: Still needed to thoroughly review AI-generated code

**Best Practices I Followed:**
- Always reviewed and understood AI-generated code before committing
- Tested all AI-suggested solutions thoroughly
- Used AI as a pair programmer, not a replacement for understanding
- Maintained ownership of architectural decisions

**Conclusion:**
AI was a powerful tool that accelerated development while maintaining code quality. It was particularly useful for:
- Generating boilerplate code
- Writing comprehensive tests
- Creating modern UI components
- Debugging and refactoring

However, I ensured that I understood every piece of code and made final decisions on architecture and implementation details. The AI was a co-pilot, not an autopilot.

## 📝 License

This project is created for educational purposes as part of a TDD Kata exercise.

## 👤 Author

Developed as part of a Test-Driven Development exercise, demonstrating modern full-stack development practices with AI assistance.

---

**Note**: This project follows TDD principles. Tests were written before implementation, following the Red-Green-Refactor cycle. All commits reflect this development approach.

