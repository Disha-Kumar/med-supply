# MedChain - Medicine Supply Chain Management Platform

## Overview

MedChain is a Service-Oriented Architecture (SOA) based medicine supply chain management platform designed for enterprise healthcare operations. The system facilitates coordination between pharmacies, hospitals, distributors, and manufacturers through comprehensive inventory tracking, order management, and shipment coordination capabilities.

The platform provides real-time visibility into medicine inventory levels, regulatory compliance information, supplier relationships, and end-to-end order fulfillment tracking across the healthcare supply chain.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript using Vite as the build tool and development server
- Client-side routing implemented via Wouter (lightweight React Router alternative)
- Component composition using functional components with hooks

**UI Component Library**
- Shadcn/UI component system (New York variant) built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens following Carbon Design System principles
- IBM Plex Sans for primary typography, IBM Plex Mono for data/code display
- Dark/light theme support with CSS custom properties for color management

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management
- Form state managed by React Hook Form with Zod schema validation
- No global client-side state management - relies on server state synchronization

**Design System Approach**
- Enterprise-focused design following Carbon Design System with Material Design data visualization
- Emphasis on data-dense interfaces suitable for B2B healthcare applications
- Consistent spacing system using Tailwind units (2, 4, 6, 8)
- Fixed sidebar navigation (16rem width) with collapsible option
- Responsive grid layouts for dashboards and card-based views

### Backend Architecture

**Server Framework**
- Express.js running on Node.js with TypeScript
- ESM module system throughout the codebase
- RESTful API design pattern with resource-based endpoints

**API Structure**
- Resource-oriented endpoints following REST conventions:
  - `/api/medicines` - Medicine catalog management
  - `/api/inventory` - Inventory tracking and stock levels
  - `/api/suppliers` - Supplier directory and relationships
  - `/api/orders` - Order lifecycle management
  - `/api/shipments` - Shipment tracking and logistics
- JSON request/response format with Zod schema validation
- Error responses with appropriate HTTP status codes

**Development Environment**
- Vite middleware mode for development with HMR
- Custom request logging middleware for API debugging
- Static file serving for production builds

### Data Storage

**Database**
- PostgreSQL as the primary relational database
- Drizzle ORM for type-safe database interactions and query building
- Schema-first approach with TypeScript type inference from Drizzle schemas

**Schema Design**
Core entities include:
- **Medicines**: Product catalog with regulatory information, batch numbers, manufacturer details
- **Inventory**: Stock levels, locations, expiry dates, low-stock thresholds
- **Suppliers**: Contact information, supplier types (manufacturer/distributor)
- **Orders**: Purchase orders with status tracking, customer details, delivery expectations
- **Order Items**: Line items linking orders to specific medicines
- **Shipments**: Logistics tracking with carrier information, tracking numbers, delivery status

**Data Relationships**
- Inventory items reference medicines (medicine catalog as source of truth)
- Orders reference suppliers and contain multiple order items
- Shipments reference orders for fulfillment tracking
- Type-safe joins defined through Drizzle relations for complex queries (OrderWithDetails, ShipmentWithOrder, InventoryWithMedicine)

### External Dependencies

**Database Service**
- Neon serverless PostgreSQL (@neondatabase/serverless)
- Connection via DATABASE_URL environment variable
- Serverless-optimized connection pooling

**UI Component Libraries**
- Radix UI primitives for accessible, unstyled components (dialogs, dropdowns, popovers, etc.)
- Embla Carousel for carousel functionality
- Lucide React for iconography
- cmdk for command palette/search interfaces

**Form Handling & Validation**
- React Hook Form for form state management
- Zod for runtime schema validation
- @hookform/resolvers for Zod-React Hook Form integration
- drizzle-zod for automatic schema generation from database models

**Development Tools**
- TypeScript for static typing across client and server
- ESBuild for production server bundling
- tsx for TypeScript execution in development
- Replit-specific plugins for development environment integration

**Utility Libraries**
- date-fns for date manipulation and formatting
- clsx and tailwind-merge (via cn utility) for conditional className composition
- class-variance-authority for component variant management
- nanoid for unique ID generation (used in logging)