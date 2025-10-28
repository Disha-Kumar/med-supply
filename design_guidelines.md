# Design Guidelines: SOA-Based Medicine Supply Chain Management Platform

## Design Approach
**Selected System**: Carbon Design System with Material Design data visualization principles

**Rationale**: Enterprise healthcare platform requiring data-dense interfaces, professional credibility, and multi-role functionality. Carbon's structured approach suits complex B2B applications with extensive data tables and workflows.

## Typography System

**Font Stack**: IBM Plex Sans (primary), IBM Plex Mono (data/codes)
- **H1 (Page Titles)**: text-3xl font-semibold tracking-tight
- **H2 (Section Headers)**: text-2xl font-semibold 
- **H3 (Card/Panel Titles)**: text-lg font-semibold
- **Body Text**: text-sm font-normal leading-relaxed
- **Labels**: text-xs font-medium uppercase tracking-wider
- **Data/Metrics**: text-base font-mono (for batch numbers, IDs)
- **Table Headers**: text-xs font-semibold uppercase tracking-wide

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, and 8
- Component internal padding: p-4 or p-6
- Section spacing: space-y-6 or space-y-8
- Card gaps: gap-4 or gap-6
- Table cell padding: px-4 py-2

**Grid Structure**:
- Dashboard layout: Sidebar (w-64) + Main content (flex-1)
- Main content container: max-w-7xl mx-auto px-6 py-8
- Card grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Stat cards: grid-cols-2 lg:grid-cols-4 gap-4

## Component Library

### Navigation
**Top Bar**: Fixed header (h-16) spanning full width
- Platform logo/name (left)
- Global search bar (center, max-w-lg)
- User profile, notifications, role selector (right)

**Sidebar Navigation**: Fixed left sidebar (w-64)
- Role-based menu sections with icons
- Grouped navigation items (Dashboard, Inventory, Orders, Shipments, Suppliers, Reports)
- Active state: subtle background treatment
- Collapsed state option for more workspace

### Dashboard Components

**Stat Cards**: Elevated cards with key metrics
- Structure: Icon + Label + Large number + Trend indicator
- Layout: p-6, rounded-lg, shadow-sm
- Metrics: Total Inventory Value, Active Orders, Low Stock Items, Pending Shipments

**Data Tables**: Enterprise-grade tables with full functionality
- Sticky headers with sort indicators
- Row hover states
- Alternating row backgrounds for readability
- Actions column (right-aligned): icon buttons for View/Edit/Delete
- Pagination controls at bottom
- Inline filters and search within table headers
- Checkbox selection for bulk actions
- Export functionality button (top-right)

**Status Badges**: Compact status indicators
- Rounded-full px-3 py-1 text-xs font-medium
- Types: Pending, Approved, Shipped, Delivered, Expired, Low Stock

**Form Layouts**: Structured input sections
- Two-column grid for standard forms (grid-cols-2 gap-6)
- Full-width for text areas and special inputs
- Required field indicators
- Inline validation messages
- Form sections with dividers and section headers

### Specialized Components

**Inventory Cards**: Product-focused cards for medicine catalog
- Medicine name + Generic name
- Batch number (monospace)
- Stock level progress bar
- Expiration date with warning indicators
- Quick action buttons: Reorder, View Details

**Order Timeline**: Horizontal stepper for order tracking
- Visual progression: Created → Approved → Shipped → Delivered
- Date stamps under each stage
- Active/completed/pending states

**Alert Banners**: System-wide notifications
- Critical alerts (expiring medicines): Top of content area
- Low stock warnings: Within inventory sections
- Dismissible with icon on right

**Search and Filters Panel**: Collapsible filter sidebar
- Accordion-style filter groups
- Checkboxes for multi-select
- Date range pickers
- Apply/Reset buttons at bottom

### Modal Dialogs
- Standard size: max-w-2xl
- Large (for forms): max-w-4xl
- Header with title + close button
- Content area: p-6
- Footer with action buttons (right-aligned)

## Role-Specific Dashboards

Each user role sees customized dashboard layout:
- **Manufacturer**: Production schedule, bulk order overview, distribution tracking
- **Distributor**: Shipment management focus, multi-source inventory
- **Hospital/Pharmacy**: Consumption tracking, reorder automation, patient safety alerts

## Responsive Behavior

**Desktop (lg and above)**: Full sidebar + multi-column layouts
**Tablet (md)**: Collapsible sidebar, two-column grids become single
**Mobile**: Bottom navigation bar, stacked cards, simplified tables (horizontal scroll or card view)

## Data Visualization

**Charts**: Use Chart.js or Recharts for:
- Inventory trends: Line charts
- Stock distribution: Donut charts
- Order volume: Bar charts
- Size: Standard (h-64), Large dashboard widgets (h-80)

**Progress Indicators**:
- Stock levels: Horizontal progress bars with percentage
- Order completion: Circular progress
- Loading states: Skeleton screens for tables/cards

## Interaction Patterns

**Primary Actions**: Prominent buttons (Create Order, Add Stock, New Supplier)
- Positioned: Top-right of content sections
- Size: px-6 py-2.5 text-sm font-semibold

**Secondary Actions**: Ghost or outline buttons
**Tertiary Actions**: Icon-only buttons in tables/cards

**Animations**: Minimal and purposeful
- Table row hover: subtle background transition
- Modal entrance: fade-in (150ms)
- Loading spinners: smooth rotation
- NO scroll animations or complex transitions

## Accessibility Standards
- ARIA labels on all interactive elements
- Keyboard navigation support for tables and forms
- Focus indicators on all focusable elements (ring-2)
- Proper heading hierarchy throughout
- Alt text for status icons
- High contrast for critical alerts

## Images
**No hero images needed** - This is an enterprise application dashboard. Any imagery should be:
- Product/medicine placeholder images in catalog cards (square, 80x80px)
- Company logos in supplier directory (60px height, contained)
- User avatars (40x40px, rounded-full)
- Empty state illustrations (centered, max-w-md)