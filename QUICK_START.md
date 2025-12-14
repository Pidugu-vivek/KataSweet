# 🚀 Quick Start Guide

## Prerequisites

Make sure you have installed:
- **Node.js** (v18 or higher) - Check with: `node --version`
- **npm** (comes with Node.js) - Check with: `npm --version`
- **MongoDB** running locally OR MongoDB Atlas account

## Step 1: Install Dependencies

### Backend Dependencies
```bash
npm install
```

### Frontend Dependencies
```bash
cd client
npm install
cd ..
```

## Step 2: Setup Environment Variables

Create a `.env` file in the root directory (same level as `package.json`):

```bash
# Create .env file
touch .env
```

Add the following content to `.env`:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/sweet-shop
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

**Note**: 
- For local MongoDB: Use `mongodb://localhost:27017/sweet-shop`
- For MongoDB Atlas: Replace with your connection string

## Step 3: Start MongoDB

### Option A: Local MongoDB
Make sure MongoDB is running on your system:
```bash
# On macOS (if installed via Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
# Start MongoDB service from Services panel
```

### Option B: MongoDB Atlas
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env` file

## Step 4: Run the Application

You need **TWO terminal windows** - one for backend, one for frontend.

### Terminal 1: Start Backend Server
```bash
npm run dev
```

You should see:
```
MongoDB connected successfully
Server is running on port 3000
```

### Terminal 2: Start Frontend Server
```bash
cd client
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

## Step 5: Access the Application

1. **Open your browser** and go to: http://localhost:5173
2. **Register a new account**:
   - Click "Register here"
   - Enter email and password
   - Select "Admin" role for full access
   - Click "Register"
3. **Start using the app!**

## Testing

### Run Backend Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## Troubleshooting

### Port Already in Use
If port 3000 is already in use:
1. Change `PORT` in `.env` file to another port (e.g., `3001`)
2. Update `vite.config.ts` proxy target if needed

### MongoDB Connection Error
- Check if MongoDB is running: `mongosh` or `mongo`
- Verify `MONGODB_URI` in `.env` is correct
- For Atlas: Check your IP is whitelisted and credentials are correct

### Module Not Found Errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Do the same in `client/` directory

### Frontend Not Connecting to Backend
- Make sure backend is running on port 3000
- Check `vite.config.ts` proxy configuration
- Verify CORS is enabled in backend (it is by default)

## Development Commands

### Backend
```bash
npm run dev      # Start development server with hot reload
npm run build    # Build for production
npm start        # Start production server
npm test         # Run tests
```

### Frontend
```bash
cd client
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## API Endpoints

Once the backend is running, you can test the API:

```bash
# Health check
curl http://localhost:3000/health

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## First Time Setup Checklist

- [ ] Node.js installed (v18+)
- [ ] MongoDB running (local or Atlas)
- [ ] Backend dependencies installed (`npm install`)
- [ ] Frontend dependencies installed (`cd client && npm install`)
- [ ] `.env` file created with correct values
- [ ] Backend server running (`npm run dev`)
- [ ] Frontend server running (`cd client && npm run dev`)
- [ ] Browser opened to http://localhost:5173
- [ ] User account created

## Need Help?

Check the main [README.md](./README.md) for detailed documentation.

