# Organia UI Task - Product Dispatch System

This is a modern, responsive web application built for managing product dispatch details. It features a multi-tab form system, interactive map integration for location selection, and robust validation logic.

## Features

- **Multi-Tab Form Layout**: Efficiently manage multiple product entries (T 01, T 02, etc.) within a single interface.
- **Interactive Map Integration**: Powered by Leaflet, allowing users to pin exact locations for both sender and receiver.
- **Comprehensive Validation**: Real-time validation for contact details, addresses, and product specifications.
- **Modern UI/UX**: Built with Tailwind CSS 4, featuring a clean, professional aesthetic with smooth transitions and feedback modals.
- **Responsive Design**: Fully optimized for various screen sizes, from desktop to mobile.

##  screenshots

| Home Dashboard | Form Validation |
| :---: | :---: |
| ![Home](public/screenshots/home.png) | ![Validation 1](public/screenshots/validation.png) |
| **Validation Details** | **Field Validation** |
| ![Validation 2](public/screenshots/validation2.png) | ![Validation 3](public/screenshots/validation3.png) |

## Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Maps**: [Leaflet](https://leafletjs.com/) & [React Leaflet](https://react-leaflet.js.org/)
- **Utilities**: `clsx`, `tailwind-merge`

##  Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

##  Project Structure

```text
src/
├── app/            # Next.js App Router (Layouts, Pages)
├── components/     # UI Components
│   ├── common/     # Reusable UI elements (Buttons, Modals)
│   ├── features/   # Feature-specific components (Map, ProductForm)
│   ├── layout/     # Structural components (Navbar, Sidebar)
│   └── ui/         # Basic UI primitives (Tabs)
├── layouts/        # Page layout wrappers
├── lib/            # Utility functions
├── types/          # TypeScript definitions
└── pages/          # Home page implementation
```

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.

