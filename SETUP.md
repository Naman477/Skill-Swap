# Skill Swap Platform Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance)
- Git

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd skill-swap
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory with the following content:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_jwt_secret_key_here
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

### 4. Root Directory Setup

```bash
cd ..
npm install
```

## Running the Application

### Development Mode

To run both frontend and backend in development mode:

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:3000

### Running Services Separately

#### Backend Only
```bash
cd server
npm run dev
```

#### Frontend Only
```bash
cd client
npm run dev
```

## Database Setup

### Local MongoDB Installation

1. Install MongoDB Community Server
2. Start MongoDB service
3. The application will automatically create the `skillswap` database

### MongoDB Atlas (Cloud)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in your `.env` file

## Environment Variables

### Backend (.env file in server directory)

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_jwt_secret_key_here
```

### Key Variables Explained

- `NODE_ENV`: Environment (development/production)
- `PORT`: Port for the backend server
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token generation

## Testing the Application

### 1. Start the Development Servers

```bash
npm run dev
```

### 2. Access the Application

Open your browser and navigate to http://localhost:3000

### 3. Register a New User

- Click on "Register" in the navigation
- Fill in the registration form
- Submit to create your account

### 4. Login

- Use your credentials to login
- You'll be redirected to the home page

### 5. Complete Your Profile

- Go to "My Profile" in the navigation
- Add your skills, location, and availability
- Set your profile visibility (public/private)

### 6. Search for Users

- Use the search bar on the home page
- Search by skill name (e.g., "Photoshop", "Excel")

### 7. Request a Skill Swap

- Visit a user's profile
- Click "Request Skill Swap"
- Fill in the details and submit

### 8. Manage Swaps

- Go to "Swaps" in the navigation
- View your requests and pending swaps
- Accept or reject incoming requests

## Admin Features

To access admin features:

1. Register a normal user account
2. Manually update the user's role in the database to "admin"
3. Login and access the "Admin" section in navigation

Admin features include:
- User management (ban/unban)
- Monitor all swaps
- View platform statistics

## Building for Production

### Frontend Build

```bash
cd client
npm run build
```

This creates a `dist` folder with the production-ready frontend.

### Backend Deployment

The backend can be deployed to any Node.js hosting platform (Heroku, AWS, etc.).

Make sure to set the environment variables on your hosting platform.

## Troubleshooting

### Common Issues

1. **Port already in use**
   - Change the PORT in `.env` file
   - Or kill the process using that port

2. **MongoDB connection failed**
   - Ensure MongoDB is running
   - Check your `MONGODB_URI` in `.env`

3. **CORS errors**
   - Ensure the frontend and backend are properly configured
   - Check the proxy settings in `vite.config.js`

4. **JWT token errors**
   - Check that `JWT_SECRET` is set in `.env`
   - Ensure the secret is consistent between restarts

### Getting Help

If you encounter issues:
1. Check the console for error messages
2. Verify all installation steps were completed
3. Ensure environment variables are correctly set
4. Check that MongoDB is running and accessible

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.