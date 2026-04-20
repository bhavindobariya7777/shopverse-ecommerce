# ShopVerse - E-Commerce Platform

A modern e-commerce shopping platform built with React, TypeScript, and Redux.

## Project Overview

ShopVerse is a fully responsive e-commerce application with shopping cart functionality, user authentication, and smooth animations.

## Tech Stack

- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation

## Project Workflow

### 1. Setup & Installation

```bash
# Clone the repository
# Install dependencies
npm install

# Start development server
npm start
```

### 2. Development Process

1. **Feature Development**
   - Create components in `src/components/`
   - Add pages in `src/pages/`
   - Update Redux state in `src/redux/`

2. **TypeScript Integration**
   - Define types in `src/types/`
   - Use interfaces for props and state
   - Ensure type safety throughout

3. **Styling**
   - Use Tailwind CSS classes
   - Maintain responsive design
   - Follow mobile-first approach

### 3. Build & Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
|
|--- components/          # Reusable UI components
|--- pages/              # Page components
|--- redux/              # Redux store and slices
|--- types/              # TypeScript definitions
|--- assets/             # Images and static assets
|--- constants/          # Application constants
|
|--- App.tsx             # Main application
|--- index.tsx           # Entry point
```

## Key Features

- **Product Catalog**: Browse and filter products
- **Shopping Cart**: Add/remove/update cart items
- **User Authentication**: Sign up and sign in
- **Responsive Design**: Mobile, tablet, desktop ready
- **Animations**: Smooth transitions and interactions

## Available Scripts

| Script | Purpose |
|--------|---------|
| `npm start` | Development server |
| `npm run build` | Production build |
| `npm test` | Run tests |
| `npm run lint` | Code quality check |

## Development Guidelines

1. **Component Structure**
   ```typescript
   interface Props {
     prop1: string;
     prop2?: number;
   }

   const Component: React.FC<Props> = ({ prop1, prop2 }) => {
     return <div>{prop1}</div>;
   };
   ```

2. **State Management**
   - Use Redux Toolkit for global state
   - Keep local state in components when possible
   - Type all state properly

3. **Code Quality**
   - Follow TypeScript best practices
   - Use ESLint for code quality
   - Write meaningful variable names

## Troubleshooting

### Common Issues

**TypeScript Errors:**
```bash
npm run type-check
```

**Build Issues:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Port Issues:**
```bash
PORT=3001 npm start
```

## Getting Started

1. Install Node.js (v14+)
2. Clone the repository
3. Run `npm install`
4. Start with `npm start`
5. Open http://localhost:3000

---

Built with React, TypeScript, and modern web technologies.


