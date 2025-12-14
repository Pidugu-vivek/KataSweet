# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- Node.js (v18+) installed: `node --version`
- MongoDB running locally or MongoDB Atlas account

## Step-by-Step Setup

### 1. Install Backend Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

### 3. Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

### 4. Start MongoDB
- **Local MongoDB**: Ensure MongoDB service is running
- **MongoDB Atlas**: Update `MONGODB_URI` in `.env` with your connection string

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 6. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- Health Check: http://localhost:3000/health

## Testing

Run backend tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

## First User

1. Open http://localhost:5173
2. Click "Register here"
3. Create an account (select "Admin" role for full access)
4. Start managing your sweet shop!

