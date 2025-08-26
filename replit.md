# Personal Portfolio Application

## Overview

This is a modern personal portfolio website for SumaSri Nangina, a Computer Science student showcasing her skills as a Full-Stack Developer, Data Analyst, and AI Enthusiast. The application is built as a single-page application with smooth scrolling navigation and includes sections for hero introduction, about, skills, projects, experience, and contact information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a modern React-based stack with TypeScript for type safety and Vite as the build tool. The frontend is structured as a single-page application with component-based architecture using React functional components with hooks.

**Key Design Decisions:**
- **React with TypeScript**: Chosen for type safety and modern development experience
- **Vite**: Selected for fast development server and optimized production builds
- **Single Page Application**: Provides smooth user experience with client-side navigation using Wouter for routing
- **Component-based Structure**: Modular design with reusable UI components organized in separate directories

### Styling and UI Framework
The application uses Tailwind CSS for utility-first styling combined with shadcn/ui component library for consistent, accessible UI components.

**Key Design Decisions:**
- **Tailwind CSS**: Enables rapid UI development with utility classes and consistent design system
- **shadcn/ui**: Provides pre-built, accessible components built on Radix UI primitives
- **CSS Variables**: Used for theming support with custom portfolio colors
- **Framer Motion**: Integrated for smooth animations and scroll-based interactions
- **Responsive Design**: Mobile-first approach with responsive breakpoints

### State Management and Data Fetching
The application uses React Query (TanStack Query) for server state management and local React state for component-level state.

**Key Design Decisions:**
- **React Query**: Chosen for efficient server state management, caching, and background updates
- **Local Component State**: Used for form inputs and UI interactions
- **Custom Hooks**: Created for reusable logic like scroll animations

### Backend Architecture
The backend is built with Express.js and follows a RESTful API pattern. The server is configured to work seamlessly with the Vite development setup.

**Key Design Decisions:**
- **Express.js**: Selected for its simplicity and ecosystem compatibility
- **Middleware Architecture**: Uses Express middleware for request logging, error handling, and body parsing
- **Development Integration**: Configured to work with Vite's middleware for seamless development experience

### Database and Data Storage
The application is configured to use PostgreSQL with Drizzle ORM for database operations, though currently implements in-memory storage for development.

**Key Design Decisions:**
- **Drizzle ORM**: Chosen for type-safe database operations and excellent TypeScript integration
- **PostgreSQL**: Selected as the production database for reliability and feature richness
- **Memory Storage**: Temporary implementation for development with interface-based design for easy swapping
- **Schema-first Design**: Database schema defined with Drizzle and Zod for validation

### Project Structure and Organization
The codebase follows a monorepo structure with clear separation between client, server, and shared code.

**Directory Structure:**
- `client/`: Frontend React application
- `server/`: Backend Express.js application  
- `shared/`: Shared types, schemas, and utilities
- `attached_assets/`: Static assets and images

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database service (`@neondatabase/serverless`)
- **PostgreSQL Session Store**: Uses `connect-pg-simple` for session management

### UI and Design Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Framer Motion**: Animation library for smooth transitions and interactions
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography

### Development and Build Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type checking and enhanced development experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration

### Form Handling and Validation
- **React Hook Form**: Efficient form handling with minimal re-renders
- **Zod**: Schema validation library integrated with forms
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Data Fetching and State Management
- **TanStack React Query**: Server state management and data fetching
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL dialect

### Contact Form Integration
- **EmailJS/FormSubmit**: Planned integration for contact form submissions without backend email handling

### Deployment Platform
- **Replit**: Development environment and hosting platform
- **Vercel**: Planned production deployment platform for optimized performance