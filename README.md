# Frontend

A comprehensive healthcare platform built with Turbo monorepo architecture, featuring separate applications for doctors and patients, backed by a robust Node.js API.

## 🚀 Tech Stack

- **Monorepo Management**: Turborepo
- **Frontend Framework**: React 18 with Vite
- **Backend Framework**: Node.js with Express.js
- **Database**: MongoDB
- **Caching**: Redis
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time Communication**: LiveKit
- **Package Manager**: pnpm (recommended for monorepos)

## 📁 Project Structure

```
healthcare-platform/
├── apps/
│   ├── doctor-site/           # Doctor's portal (React + Vite)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── utils/
│   │   │   ├── styles/
│   │   │   └── App.tsx
│   │   ├── public/
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   └── tsconfig.json
│   │
│   ├── patient-site/          # Patient's portal (React + Vite)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── utils/
│   │   │   ├── styles/
│   │   │   └── App.tsx
│   │   ├── public/
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   └── tsconfig.json
│   │
│   └── api/                   # Backend API server
│       ├── controllers/
│       ├── models/
│       ├── routes/
│       ├── middleware/
│       ├── utils/
│       └── server.js
│
├── packages/                  # Shared packages
│   ├── ui/                   # Shared UI components
│   ├── utils/                # Shared utilities
│   ├── types/                # Shared TypeScript types
│   └── config/               # Shared configurations
│
├── .env                      # Environment variables
├── .gitignore
├── package.json              # Root package.json
├── turbo.json               # Turbo configuration
├── pnpm-workspace.yaml      # PNPM workspace config
└── README.md
```

## 🛠️ Prerequisites

### Required Software

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **pnpm** (v8 or higher) - `npm install -g pnpm`
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Redis** (v6 or higher) - [Download here](https://redis.io/download)
- **Git** - [Download here](https://git-scm.com/)

### Optional Tools

- **MongoDB Compass** (GUI for MongoDB)
- **Postman** or **Insomnia** (API testing)
- **VS Code** with Turbo extension

## ⚡ Quick Start

### 1. Clone and Install

```bash
git clone <your-repository-url>
cd healthcare-platform

# Install all dependencies for all apps
pnpm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
# Database Configuration
MONGOURI=mongodb://localhost:27017/mydatabase

# Server Configuration
PORT=5050
DEV_MODE=DEV

# JWT Configuration
JWT_SECRET=fhkjgskjhvbhdskjbvds
JWT_COOKIE_EXPIRES_IN=1d

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379

# LiveKit Configuration
LIVEKIT_URL=wss://happycare-n00earcz.livekit.cloud
LIVEKIT_API_KEY=APWijM
LIVEKIT_API_SECRET=LFjJAx7K4F

# Frontend URLs
VITE_API_URL=http://localhost:5050
VITE_DOCTOR_SITE_URL=http://localhost:3000
VITE_PATIENT_SITE_URL=http://localhost:5173
```

### 3. Start Required Services

#### MongoDB

```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
# or
brew services start mongodb/brew/mongodb-community
```

#### Redis

```bash
# Windows
redis-server

# macOS/Linux
sudo systemctl start redis
# or
brew services start redis
```

### 4. Run the Applications

#### Start All Applications (Recommended)

```bash
# Start all apps in development mode
pnpm dev

# This will start:
# - API server on http://localhost:5050
# - Doctor site on http://localhost:3000
# - Patient site on http://localhost:5173
```

#### Start Individual Applications

```bash
# Start only the API
pnpm dev --filter=api

# Start only the doctor site
pnpm dev --filter=doctor-site

# Start only the patient site
pnpm dev --filter=patient-site

# Start multiple specific apps
pnpm dev --filter=doctor-site --filter=patient-site
```

## 🏥 Applications Overview

### Doctor Site (Port 3000)

**Purpose**: Healthcare provider portal for managing patients, appointments, and medical records.

**Key Features**:

- Patient management dashboard
- Appointment scheduling
- Medical records access
- Video consultation integration
- Prescription management

**Access**: http://localhost:3000

### Patient Site (Port 5173)

**Purpose**: Patient portal for booking appointments, viewing medical history, and communicating with doctors.

**Key Features**:

- Appointment booking
- Medical history viewing
- Doctor communication
- Video consultation
- Prescription tracking

**Access**: http://localhost:5173

### API Server (Port 5050)

**Purpose**: Backend services providing data and functionality to both frontend applications.

**Key Features**:

- Authentication \& authorization
- Patient/doctor data management
- Appointment scheduling
- Real-time communication
- File storage management

**Access**: http://localhost:5050

## 🔧 Available Scripts

### Root Level Commands

```bash
# Start all applications in development
pnpm dev

# Build all applications
pnpm build

# Run tests across all apps
pnpm test

# Lint all applications
pnpm lint

# Clean all build artifacts
pnpm clean

# Install dependencies for all apps
pnpm install
```

### Application-Specific Commands

```bash
# Doctor Site
pnpm dev --filter=doctor-site     # Start development server
pnpm build --filter=doctor-site   # Build for production
pnpm test --filter=doctor-site    # Run tests

# Patient Site
pnpm dev --filter=patient-site    # Start development server
pnpm build --filter=patient-site  # Build for production
pnpm test --filter=patient-site   # Run tests

# API
pnpm dev --filter=api             # Start development server
pnpm build --filter=api           # Build for production
pnpm test --filter=api            # Run tests
```

## 🏗️ Turbo Configuration

### turbo.json

```json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", "build/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": ["build"],
      "outputs": ["coverage/**"]
    },
    "lint": {
      "outputs": []
    },
    "clean": {
      "cache": false
    }
  }
}
```

### pnpm-workspace.yaml

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

## 🔗 Inter-App Communication

### Shared Components

Located in `packages/ui/`, these components can be used across both applications:

- Button, Input, Modal components
- Layout components
- Form components
- Loading states

## 🚀 Deployment

### Development

```bash
# Start all services
pnpm dev
```

### Production Build

```bash
# Build all applications
pnpm build

# Start production servers
pnpm start
```

### Docker Deployment

```bash
# Build and start with Docker
docker-compose up --build

# Start in background
docker-compose up -d
```

## 🧪 Testing Strategy

### Unit Tests

```bash
# Run all tests
pnpm test

# Run tests for specific app
pnpm test --filter=doctor-site

# Run tests in watch mode
pnpm test:watch
```

### E2E Tests

```bash
# Run end-to-end tests
pnpm test:e2e

# Run E2E tests for specific flow
pnpm test:e2e --spec="doctor-patient-flow"
```

## 🔐 Authentication Flow

1. **Doctor Login**: Access via doctor-site → JWT stored → Access API
2. **Patient Login**: Access via patient-site → JWT stored → Access API
3. **Role-based Access**: API validates JWT and user role for endpoints
4. **Cross-app Security**: Shared authentication state management

## 📊 Performance Optimization

### Turbo Benefits

- **Parallel Execution**: All apps start simultaneously
- **Incremental Builds**: Only changed apps rebuild
- **Shared Caching**: Faster subsequent builds
- **Task Dependencies**: Proper build order management

### Vite Benefits

- **Fast HMR**: Hot module replacement
- **Optimized Bundling**: Tree-shaking and code splitting
- **Development Speed**: Instant server start

## 🚨 Troubleshooting

### Common Issues

1. **Port Conflicts**

```bash
# Kill processes on specific ports
lsof -ti:3000 | xargs kill  # Doctor site
lsof -ti:5173 | xargs kill  # Patient site
lsof -ti:5050 | xargs kill  # API
```

2. **Turbo Cache Issues**

```bash
# Clear Turbo cache
pnpm turbo clean

# Clear all node_modules and reinstall
pnpm clean
pnpm install
```

3. **Build Failures**

```bash
# Build with verbose output
pnpm build --verbose

# Build specific app only
pnpm build --filter=doctor-site
```

4. **Database Connection Issues**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify database permissions

## 📚 Development Workflow

### Adding New Features

1. Create feature branch: `git checkout -b feature/new-feature`
2. Develop in appropriate app directory
3. Use shared components from `packages/ui`
4. Add tests for new functionality
5. Run `pnpm build` to ensure all apps build
6. Submit pull request

### Adding Shared Components

1. Create component in `packages/ui`
2. Export from `packages/ui/index.ts`
3. Import in apps: `import { Component } from '@repo/ui'`
