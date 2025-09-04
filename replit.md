# GitHub Profile Tracker

## Overview

This is a modern web application that tracks and visualizes GitHub user profile statistics. Built with React and Express.js, it provides comprehensive analytics including language distribution, repository statistics, contribution patterns, and activity timelines. The application fetches data from the GitHub API and presents it through interactive charts and visualizations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React using Vite as the build tool and development server. It follows a component-based architecture with:

- **Client-side routing** using Wouter for lightweight navigation
- **State management** through TanStack Query for server state and local React state for UI state
- **UI components** built with shadcn/ui component library and Radix UI primitives
- **Styling** implemented with Tailwind CSS for utility-first responsive design
- **Data visualization** using Recharts for interactive charts and graphs

The frontend structure separates concerns into pages, components, hooks, and utilities. Components are organized by feature (profile, charts, analytics) with reusable UI components in a dedicated directory.

### Backend Architecture
The backend uses Express.js with TypeScript and follows a simple REST API pattern:

- **Proxy server** that acts as an intermediary between the frontend and GitHub API
- **In-memory caching** to reduce API calls and improve performance
- **Error handling** for GitHub API rate limits and user not found scenarios
- **Parallel API requests** to efficiently fetch user data, repositories, and events

The server structure includes dedicated modules for routes, storage, and Vite integration for development.

### Data Processing
The application transforms raw GitHub API data into meaningful analytics:

- **Language statistics** calculated from repository data
- **Repository metrics** including stars, forks, and size distribution
- **Activity patterns** derived from events and commit history
- **Productivity scores** based on contribution frequency and collaboration

### Development Workflow
The project uses a monorepo structure with separate client and server directories. Development leverages Vite's hot module replacement and the server provides API endpoints that proxy GitHub requests to avoid CORS issues.

## External Dependencies

### Primary Frameworks
- **React 18** with TypeScript for the frontend user interface
- **Express.js** for the backend API server
- **Vite** as the build tool and development server

### UI and Styling
- **Tailwind CSS** for utility-first styling and responsive design
- **shadcn/ui** component library built on Radix UI primitives
- **Radix UI** for accessible, unstyled UI components
- **Recharts** for data visualization and interactive charts

### Data Management
- **TanStack Query** for server state management and caching
- **Axios** for HTTP requests to GitHub API
- **Zod** for runtime type validation and schema definitions

### Database and Storage
- **Drizzle ORM** configured for PostgreSQL (currently using in-memory storage)
- **@neondatabase/serverless** for PostgreSQL database connection

### Development Tools
- **TypeScript** for type safety across the entire application
- **ESBuild** for production builds
- **PostCSS** with Autoprefixer for CSS processing

### External APIs
- **GitHub REST API v3** for fetching user profiles, repositories, and events
- **GitHub GraphQL API v4** (configured but not actively used)

The application is designed to be deployed on platforms like Replit with environment variable configuration for database connections and API keys.