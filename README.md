# Influenza

A full-stack web application platform for project management, freelancing, and collaboration. The platform enables users to create projects, manage bids, communicate via real-time chat, and build professional connections.

## 🏗️ Architecture

This is a monorepo containing:

- **Backend**: Node.js/Express REST API with TypeScript
- **Frontend (CRA)**: React application built with Create React App
- **Frontend (Next.js)**: Next.js application (minimal setup)

## 🚀 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT, bcrypt
- **Real-time**: Socket.io
- **Documentation**: Swagger/OpenAPI
- **Logging**: Winston
- **Testing**: Jest

### Frontend (CRA)
- **Framework**: React 18
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Data Fetching**: React Query (TanStack Query)
- **UI Library**: Material-UI (MUI)
- **Routing**: React Router v6
- **Real-time**: Socket.io Client
- **Styling**: SCSS, Emotion, Styled Components
- **Build Tool**: CRACO

## 📁 Project Structure

```
Influenza/
├── backend/              # Express.js API server
│   ├── prisma/          # Database schema and migrations
│   ├── src/
│   │   ├── controllers/ # Request handlers
│   │   ├── middlewares/ # Express middlewares
│   │   ├── routes/      # API routes
│   │   ├── services/    # Business logic
│   │   ├── utils/       # Utility functions
│   │   └── app.ts       # Express app setup
│   └── package.json
├── client-cra/          # React application (Create React App)
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── features/    # Feature-based modules
│   │   ├── pages/       # Page components
│   │   ├── router/       # Routing configuration
│   │   ├── app/         # Redux store configuration
│   │   └── hooks/       # Custom React hooks
│   └── package.json
└── client-next/         # Next.js application (minimal)
```

## ✨ Features

### Authentication & User Management
- Email/password registration and login
- Email verification
- Google OAuth integration
- User profile management
- Profile picture upload

### Project Management
- Create and manage projects
- Project listings and search
- Project details and status tracking
- Project categorization and tagging

### Bidding System
- Submit bids on projects
- Manage received bids
- Bid notifications
- Bid status tracking

### Communication
- Real-time chat using Socket.io
- Chat rooms and messaging
- Notification system

### Additional Features
- Dashboard for project overview
- Ads/Listings management
- Search and filtering
- Responsive design
- Dark/Light theme support

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database
- Yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
yarn install
```

3. Set up environment variables:
Create a `.env` file in the `backend` directory with the following variables:
```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/influenza_db
SECRET_KEY=your-secret-key-here
ORIGIN=http://localhost:3001
CREDENTIALS=true
LOG_FORMAT=combined
LOG_DIR=./logs
```

4. Set up the database:
```bash
# Generate Prisma client
yarn prisma:generate

# Run migrations
yarn prisma:migrate

# (Optional) Seed the database
yarn db:seed
```

5. Start the development server:
```bash
yarn dev
```

The API will be available at `http://localhost:3000`
API documentation (Swagger) will be available at `http://localhost:3000/api-docs`

### Frontend Setup (CRA)

1. Navigate to the client-cra directory:
```bash
cd client-cra
```

2. Install dependencies:
```bash
yarn install
```

3. Set up environment variables:
Create a `.env` file in the `client-cra` directory:
```env
REACT_APP_API_URL=http://localhost:3000
REACT_APP_SOCKET_URL=http://localhost:3500
```

4. Start the development server:
```bash
yarn start
```

The application will be available at `http://localhost:3001`

### Frontend Setup (Next.js)

1. Navigate to the client-next directory:
```bash
cd client-next
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn dev
```

## 📜 Available Scripts

### Backend
- `yarn dev` - Start development server with hot reload
- `yarn build` - Build for production
- `yarn start` - Start production server
- `yarn test` - Run tests
- `yarn lint` - Run ESLint
- `yarn prisma:migrate` - Run database migrations
- `yarn prisma:generate` - Generate Prisma client
- `yarn db:seed` - Seed the database

### Frontend (CRA)
- `yarn start` - Start development server
- `yarn build` - Build for production
- `yarn test` - Run tests
- `yarn lint` - Run ESLint
- `yarn format` - Format code with Prettier

## 🗄️ Database Schema

The application uses PostgreSQL with Prisma ORM. Key models include:

- **User**: User accounts with authentication
- **Story**: Project stories/content
- **Segment**: Story segments
- **Comment**: User comments on stories/segments
- **UserAction**: Likes/dislikes and other user actions
- **SegmentPoll**: Polling functionality
- **Tag**: Tagging system for stories and segments
- **Image**: Image storage and management
- **OTP**: One-time passwords for verification
- **EmailVerificationToken**: Email verification tokens
- **ResetPasswordToken**: Password reset tokens

See `backend/prisma/schema.prisma` for the complete schema definition.

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. Tokens are sent in the Authorization header:

```
Authorization: Bearer <token>
```

## 🌐 API Endpoints

### Authentication
- `POST /auth/signup/email` - Register with email/password
- `POST /auth/login/email` - Login with email/password
- `GET /auth/signup/email-verify` - Verify email address
- `POST /auth/signup/resend-email-verification` - Resend verification email

### User
- `GET /user` - Get current user data
- `PUT /user` - Update user data
- `PUT /user/profile_pic` - Update profile picture
- `POST /user/logout` - Logout

### Projects
- `GET /project/suggested` - Get suggested projects

### Bids
- `GET /bid` - Get all bids
- `POST /bid/seen` - Mark bid as seen
- `POST /bid/seen/all_seen` - Mark all bids as seen

### Tags
- `GET /tags` - Get tag suggestions

For complete API documentation, visit `/api-docs` when the backend server is running.

## 🧪 Testing

### Backend
```bash
cd backend
yarn test
```

### Frontend
```bash
cd client-cra
yarn test
```

## 🐳 Docker

The backend includes Docker configuration:
- `Dockerfile` - Container definition
- `docker-compose.yml` - Multi-container setup
- `nginx.conf` - Nginx configuration

## 📝 Environment Variables

### Backend
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port
- `DATABASE_URL` - PostgreSQL connection string
- `SECRET_KEY` - JWT secret key
- `ORIGIN` - Allowed CORS origin
- `CREDENTIALS` - Enable CORS credentials
- `LOG_FORMAT` - Logging format
- `LOG_DIR` - Log directory path

### Frontend (CRA)
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_SOCKET_URL` - Socket.io server URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- Project maintainers

## 🙏 Acknowledgments

- Built with modern web technologies
- Uses open-source libraries and frameworks

