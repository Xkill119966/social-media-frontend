# Social Media Frontend Application

A modern social media application built with React, TypeScript, and Vite.

## Features

- User authentication (login/register)
- Create, read, update, and delete posts
- Like/unlike posts
- Comment on posts
- Infinite scroll for posts feed
- Responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: React , TypeScript, Vite
- **State Management**: Zustand
- **Data Fetching**: React Query (TanStack Query)
- **Routing**: React Router v6
- **UI Components**: Lucide React Icons
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Build Tool**: Vite

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Backend API server running (see Backend Setup below)

## Quick Start

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:

   ```bash
   cp .env.example .env
   ```

4. Configure the environment variables (see Environment Variables section)

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open your browser to `http://localhost:5173`

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
VITE_API_URL=http://localhost:3000
```

- `VITE_API_URL`: The base URL of your backend API server

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the production-ready application
- `npm run preview` - Previews the production build locally
- `npm run lint` - Runs ESLint to check for code issues

## Project Structure

```
src/
├── api/              # API configuration and client
├── components/       # React components
│   ├── Auth/         # Authentication components
│   ├── Comments/     # Comment-related components
│   ├── Layout/       # Layout components
│   ├── Posts/        # Post-related components
│   └── ui/           # Reusable UI components
├── constant/         # Application constants
├── hooks/            # Custom React hooks
├── pages/            # Page components
├── services/         # Business logic and API services
├── stores/           # Zustand stores for state management
├── types/            # TypeScript types and interfaces
├── utils/            # Utility functions
├── App.tsx           # Main application component
├── main.tsx          # Application entry point
└── index.css         # Global styles
```

### State Management

- Global state is managed with Zustand stores
- Local component state uses React's useState hook
- Server state is managed with React Query

## Deployment

To deploy the application:

1. Build the production version:

   ```bash
   npm run build
   ```

2. The built files will be in the `dist/` directory

3. Deploy the contents of the `dist/` directory to your preferred hosting platform
