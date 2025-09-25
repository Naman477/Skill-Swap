# Skill Swap Platform

A platform that enables users to list their skills and request others in return.

## Features

### User Features
- **Basic info**: Name, location (optional), profile photo (optional)
- **Skills management**: List of skills offered and wanted
- **Availability**: Set availability (weekdays, evenings, etc.)
- **Privacy**: Make profile public or private
- **Search**: Browse or search others by skill
- **Swaps**: Request, accept, or reject skill swaps
- **Feedback**: Rate and provide feedback after a swap
- **Cancel requests**: Delete swap requests if not accepted

### Admin Features
- **User management**: Reject inappropriate profiles and ban users
- **Swap monitoring**: Monitor pending, accepted, or cancelled swaps
- **Messaging**: Send platform-wide messages
- **Reports**: Download reports of user activity, feedback logs, and swap stats

## Demo Credentials

For quick testing, you can use the "Use Demo Credentials" button on the login page, or manually enter:

- **Email**: `alex.johnson@example.com`
- **Password**: `password123`

All seeded users use the same password: `password123`. You can also use any of these emails:
- `maria.garcia@example.com`
- `david.chen@example.com`
- `sarah.williams@example.com`
- `james.wilson@example.com`
- `emma.thompson@example.com`
- `michael.brown@example.com`
- `olivia.davis@example.com`
- `william.taylor@example.com`
- `sophia.martinez@example.com`

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing

### Frontend
- React
- React Router
- Axios for API calls
- Vite for build tool

## Project Structure

```
skill-swap/
├── client/          # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── utils/
│       └── assets/
└── server/          # Node.js backend
    ├── controllers/
    ├── models/
    ├── routes/
    ├── middleware/
    ├── services/
    ├── utils/
    ├── tests/
    └── scripts/
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd skill-swap
   ```

2. **Backend setup**
   ```bash
   cd server
   npm install
   ```

3. **Frontend setup**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the frontend development server**
   ```bash
   cd client
   npm run dev
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillswap
JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Users
- `GET /api/users` - Get all public users
- `GET /api/users/search?skill=:skill` - Search users by skill
- `GET /api/users/profile/:id` - Get user by ID
- `PUT /api/users/:id/ban` - Ban user (Admin)
- `PUT /api/users/:id/unban` - Unban user (Admin)

### Swaps
- `POST /api/swaps` - Create a swap request
- `GET /api/swaps/my-swaps` - Get all swaps for current user
- `GET /api/swaps/:id` - Get swap by ID
- `PUT /api/swaps/:id/accept` - Accept swap request
- `PUT /api/swaps/:id/reject` - Reject swap request
- `PUT /api/swaps/:id/cancel` - Cancel swap request
- `GET /api/swaps` - Get all swaps (Admin)

### Feedback
- `POST /api/feedback` - Create feedback for a swap
- `GET /api/feedback/user/:userId` - Get feedback for a user
- `GET /api/feedback` - Get all feedback (Admin)

## Development

### Folder Structure Details

#### Backend (server/)
- `controllers/` - Request handlers
- `models/` - MongoDB schemas
- `routes/` - API route definitions
- `middleware/` - Custom middleware functions
- `services/` - Business logic services
- `utils/` - Utility functions (including logger)
- `tests/` - Unit and integration tests
- `scripts/` - Utility scripts (seed data, load testing)

#### Frontend (client/)
- `components/` - React components
- `utils/` - Utility functions and API calls
- `assets/` - Static assets (images, etc.)

## Testing

### Unit Testing
Run unit tests with Jest:
```bash
cd server
npm test
```

Run tests in watch mode:
```bash
cd server
npm run test:watch
```

Generate coverage report:
```bash
cd server
npm run test:coverage
```

### Integration Testing
Integration tests are included in the test suite and can be run with:
```bash
cd server
npm test
```

### Load Testing
Run load tests to evaluate performance:
```bash
cd server
npm run loadtest
```

This will simulate multiple concurrent users accessing the API endpoints.

### Module Testing
Individual modules can be tested by running specific test files:
```bash
cd server
npx jest tests/authController.test.js
```

## Logging and Error Handling

The application implements comprehensive logging for debugging purposes:

- **Error Logs**: All errors are logged to `server/logs/error-YYYY-MM-DD.log`
- **Info Logs**: General information is logged to `server/logs/info-YYYY-MM-DD.log`
- **Debug Logs**: Debug information is logged to `server/logs/debug-YYYY-MM-DD.log`

When an error occurs, detailed information is logged including:
- Timestamp
- Error message
- Stack trace
- Relevant metadata (user ID, request details, etc.)

## Future Enhancements

- Real-time messaging between users
- Image upload for profile photos
- Advanced search and filtering options
- Notifications system
- Mobile-responsive design
- Social sharing features
- Analytics dashboard for admins

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.