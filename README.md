# E-Commerce MERN Stack Frontend

This is the frontend part of an E-Commerce application built using the MERN stack (MongoDB, Express, React, Node.js). The project is currently focused on the React frontend, with the backend presumably in a separate repository or directory.

## Demo Preview

https://mrtusharkumar.github.io/ClassyShop/

## Architecture Overview

The application follows a component-based architecture using React, with routing handled by React Router DOM. It features a modern UI built with Material-UI and Tailwind CSS, along with interactive sliders powered by Swiper.

### Technologies and Libraries

- **React 19.1.0**: Core framework for building the user interface with components, hooks, and state management.
- **Vite 7.0.0**: Fast build tool and development server providing hot module replacement (HMR) and optimized production builds.
- **React Router DOM 7.6.3**: Client-side routing library for navigation between different pages/views.
- **Material-UI (@mui/material 7.1.2, @mui/icons-material 7.2.0)**: Comprehensive UI component library providing pre-built components like Tabs, Buttons, and Badges for consistent design.
- **Tailwind CSS 4.1.11**: Utility-first CSS framework for rapid styling and responsive design.
- **Styled Components 6.1.19**: Library for writing CSS-in-JS, allowing component-scoped styling.
- **Emotion (@emotion/react 11.14.0, @emotion/styled 11.14.1)**: CSS-in-JS library used internally by Material-UI for styling.
- **Swiper 11.2.10**: Touch-enabled slider/carousel library for product showcases and banners.
- **React Icons 5.5.0**: Icon library providing a wide range of icons from various sets (e.g., FaShippingFast, MdOutlineShoppingCart).
- **ESLint 9.29.0**: Linting tool for maintaining code quality and consistency.

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header/         # Site header with navigation and user actions
│   ├── HomeSlider/     # Main homepage slider
│   ├── HomeCatSlider/  # Category slider
│   ├── ProductsSlider/ # Product carousel
│   ├── AdsBannerSlider/# Advertisement banners
│   ├── BlogItem/       # Blog post component
│   ├── Footer/         # Site footer
│   └── ...
├── pages/              # Page components
│   └── Home/           # Homepage component
├── App.jsx             # Main app component with routing
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

### Application Flow

The application starts at `main.jsx`, which renders the `App` component wrapped in React's `StrictMode`. The `App` component sets up routing with `BrowserRouter` and defines routes, currently only the home route.

The Home page (`src/pages/Home/index.jsx`) is the main landing page, composed of multiple sections:
- Header with navigation, search, and user actions
- Hero slider
- Category slider
- Product showcases with tabs
- Advertisement banners
- Blog section
- Footer

### Component Interactions

- **Header**: Contains navigation links, search bar, and user action buttons (login, cart, wishlist, compare).
- **Sliders/Carousels**: Use Swiper for touch-enabled navigation through products, categories, and ads.
- **Material-UI Components**: Integrated for tabs, badges, tooltips, and buttons.
- **Styling**: Combination of Tailwind CSS classes and Styled Components for custom styling.

### Development Tools

- **Vite**: Provides fast development server with HMR.
- **ESLint**: Enforces code quality rules.
- **@vitejs/plugin-react**: Enables React Fast Refresh in Vite.

Note: This frontend does not currently include API integrations or backend communication. For a full MERN stack, the backend (Node.js/Express with MongoDB) would need to be implemented separately to handle data fetching, user authentication, and e-commerce logic.

## Architecture Diagram

```mermaid
graph TD
    A[main.jsx - Entry Point] --> B[App.jsx - Main App]
    B --> C[BrowserRouter - Routing]
    C --> D[Routes - Route Definitions]
    D --> E[Home Page - Landing Page]
    E --> F[Header - Navigation & Actions]
    F --> G[Navigation - Category Menu]
    F --> H[Search - Search Bar]
    E --> I[HomeSlider - Hero Banner]
    E --> J[HomeCatSlider - Category Showcase]
    E --> K[ProductsSlider - Product Carousels]
    E --> L[AdsBannerSlider - Ad Banners]
    E --> M[BlogItem - Blog Posts]
    E --> N[Footer - Site Footer]
    E --> O[HomeBannerV2 - Additional Banner (commented)]
```

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`
4. Preview production build: `npm run preview`

## Expanding the ESLint Configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
