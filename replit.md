# Pipeline Configuration Management Web App

## Overview

This application is a full-stack web tool for managing DataFlow xLerate pipeline configurations. DataFlow xLerate is a powerful, YAML-based data ingestion accelerator that enables declarative ETL/ELT workflows across diverse data sources and targets. The web app provides an intuitive interface for creating, editing, validating, and managing these complex YAML pipeline configurations through a modern developer-focused UI.

The application features a Monaco-based YAML editor for pipeline configuration, a visual preview system, and full CRUD operations for managing multiple pipeline files. It's designed to reduce the complexity of manually editing YAML configurations while maintaining the power and flexibility of the underlying DataFlow xLerate framework.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React + TypeScript SPA**
- Built with Vite for fast development and optimized production builds
- React 18 with functional components and hooks
- TypeScript for type safety across the application
- Wouter for lightweight client-side routing

**UI Component System**
- Shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Dark-first design system inspired by VSCode/developer tools
- Monaco Editor integration for YAML editing with syntax highlighting

**State Management**
- TanStack Query (React Query) for server state management
- Optimistic updates and automatic cache invalidation
- Query client configured for pipeline data fetching and mutations

**Design System**
- Custom color palette optimized for dark mode with reduced eye strain
- Professional technical aesthetic targeting developer workflows
- Typography using Inter for UI and JetBrains Mono for code
- Consistent spacing, border radius, and elevation system

### Backend Architecture

**Express.js REST API**
- TypeScript-based Node.js server
- RESTful endpoints for pipeline CRUD operations
- JSON request/response format
- Middleware for request logging and error handling

**API Endpoints**
- `GET /api/pipelines` - List all pipelines
- `GET /api/pipelines/:id` - Get specific pipeline
- `POST /api/pipelines` - Create new pipeline
- `PUT /api/pipelines/:id` - Update pipeline configuration
- `DELETE /api/pipelines/:id` - Delete pipeline

**Data Validation**
- Zod schemas for runtime type validation
- Drizzle-Zod integration for database schema validation
- Input sanitization on pipeline creation/updates

**Development Tools**
- Vite middleware integration for HMR in development
- Custom logging with timestamps and source tracking
- Error overlay plugin for runtime error debugging

### Data Storage

**Database Design**
- PostgreSQL via Neon serverless platform
- Drizzle ORM for type-safe database queries
- Two main tables: `users` and `pipelines`

**Pipeline Storage Schema**
- `id`: UUID primary key (auto-generated)
- `name`: Unique pipeline name (e.g., "pipeline_csv_to_csv.yaml")
- `config`: JSONB field storing complete YAML configuration
- `createdAt`: ISO timestamp for creation tracking

**Schema Evolution**
- Drizzle Kit for database migrations
- Migration files in `/migrations` directory
- Push-based schema updates via `db:push` command

**Fallback Storage**
- In-memory storage implementation (`MemStorage` class)
- Used when database connection unavailable
- Sample pipelines preloaded for demo purposes

### Build and Deployment

**Development Mode**
- Concurrent Vite dev server with HMR
- Express server with auto-reload via tsx
- Replit-specific plugins for cartographer and dev banner

**Production Build**
- Vite builds optimized frontend bundle to `dist/public`
- esbuild bundles server code to `dist/index.js`
- Static file serving from production build
- Environment-based configuration (NODE_ENV)

**Path Aliases**
- `@/` → Frontend source files (`client/src`)
- `@shared/` → Shared types and schemas
- `@assets/` → Attached documentation assets

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Accessible component primitives (20+ components including Dialog, Dropdown, Tabs, Toast)
- **Monaco Editor**: VSCode's editor for YAML syntax highlighting and editing
- **Lucide React**: Icon library for UI elements
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form validation with Zod resolvers

### Database and ORM
- **Neon Database**: Serverless PostgreSQL platform
- **Drizzle ORM**: Type-safe SQL query builder
- **Drizzle Kit**: Database migration tool

### Development Tools
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Type checking across frontend and backend
- **ESBuild**: Fast JavaScript bundler for server code
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS transformation pipeline

### Styling and Design
- **class-variance-authority**: Type-safe variant API for components
- **clsx/tailwind-merge**: Utility for conditional CSS classes
- **date-fns**: Date manipulation and formatting

### Backend Framework
- **Express.js**: Web server framework
- **connect-pg-simple**: PostgreSQL session store
- **adm-zip**: ZIP file handling for pipeline export

### Validation and Utilities
- **Zod**: TypeScript-first schema validation
- **js-yaml**: YAML parsing and stringification
- **nanoid**: Unique ID generation

### Documentation Assets
The `attached_assets` directory contains comprehensive DataFlow xLerate documentation covering:
- Pipeline architecture and execution flow
- Data store drivers (JDBC, Cassandra, Snowflake, API, SOAP)
- Data format drivers (CSV, JSON, Parquet, Excel, Delta, XML)
- Load types (full load, incremental)
- Write modes (overwrite, append, upsert)
- Transformations library
- Schema evolution strategies
- Logging and audit mechanisms