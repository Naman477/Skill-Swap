# Skill Swap Platform Architecture

```mermaid
graph TD
    A[Client - React Frontend] --> B[API Gateway]
    B --> C[Node.js/Express Backend]
    C --> D[MongoDB Database]
    
    subgraph Frontend
        A
    end
    
    subgraph Backend
        B
        C
    end
    
    subgraph Database
        D
    end
    
    C --> E[Authentication Service]
    C --> F[User Management Service]
    C --> G[Swap Management Service]
    C --> H[Feedback Service]
    
    E --> D
    F --> D
    G --> D
    H --> D
```

## Component Overview

### Frontend (React)
- **Components**: Reusable UI elements
- **Pages**: Route-specific views
- **Services**: API communication layer
- **State Management**: React hooks for local state

### Backend (Node.js/Express)
- **Controllers**: Request handlers
- **Models**: Database schemas
- **Routes**: API endpoint definitions
- **Middleware**: Authentication, validation
- **Services**: Business logic layer

### Database (MongoDB)
- **Users Collection**: User profiles and authentication
- **Swaps Collection**: Skill swap requests and status
- **Feedback Collection**: User ratings and reviews
- **Admin Logs**: Administrative actions

## Data Flow

1. **User Registration/Login**
   - Client sends credentials to Auth Service
   - Auth Service validates and creates JWT
   - Client stores token for future requests

2. **Profile Management**
   - Client requests profile data
   - User Service fetches from MongoDB
   - Client displays and allows updates

3. **Skill Search**
   - Client sends search query
   - User Service queries MongoDB
   - Results returned to client

4. **Swap Requests**
   - Client creates swap request
   - Swap Service validates and stores
   - Notification sent to recipient

5. **Swap Actions**
   - Recipient can accept/reject
   - Status updated in database
   - Both parties notified

6. **Feedback**
   - After accepted swap completion
   - Users can rate each other
   - Feedback stored in database