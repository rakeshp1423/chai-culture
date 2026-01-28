# Chai Culture

A beautiful, modern web application celebrating chai culture built with React and Vite.

## Overview

Chai Culture is a responsive web application designed to showcase the rich traditions and diversity of chai culture. The application features smooth scrolling animations, a modern UI with Tailwind CSS, and an engaging user experience.

## Features

- ⚡ **Fast Development** - Powered by Vite with Hot Module Replacement (HMR)
- 🎨 **Modern Styling** - Tailwind CSS for responsive and beautiful design
- 📱 **Fully Responsive** - Mobile-first design approach
- 🎯 **Smooth Animations** - Integrated Lenis for smooth scrolling
- 🔧 **Code Quality** - ESLint configuration for consistent code standards
- 🎭 **Icon Support** - React Icons for beautiful SVG icons

## Tech Stack

- **React** 19.2.0 - UI library
- **Vite** 7.2.4 - Build tool and dev server
- **Tailwind CSS** 3.4.19 - Utility-first CSS framework
- **PostCSS** 8.5.6 - CSS transformation
- **Lenis** 1.0.42 - Smooth scrolling library
- **React Icons** 5.5.0 - Icon library
- **ESLint** 9.39.1 - Code linting

## Project Structure

```
chai-culture/
├── src/
│   ├── components/
│   │   ├── Hero.jsx           # Hero section component
│   │   ├── EmailSignup.jsx    # Email signup form
│   │   └── SocialIcons.jsx    # Social media icons
│   ├── assets/                # Static assets
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Application entry point
│   ├── App.css                # App styling
│   └── index.css              # Global styles
├── public/                    # Public assets
├── package.json               # Project dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
└── eslint.config.js           # ESLint configuration
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd chai-culture
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server with hot reload:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create an optimized production build:
```bash
npm run build
```

### Preview

Preview the production build locally:
```bash
npm run preview
```

### Linting

Check code quality and style:
```bash
npm run lint
```

## Components

### Hero
The main hero section component that introduces the Chai Culture brand.

### EmailSignup
A form component for users to sign up via email to receive updates.

### SocialIcons
Displays social media links and icons for community engagement.

## Styling

The project uses:
- **Tailwind CSS** for responsive utility-first styling
- **PostCSS** with Autoprefixer for vendor prefixing
- Custom CSS in `index.css` and `App.css` for specific component styles

## Development Guidelines

- Follow the ESLint configuration for consistent code style
- Use React functional components with hooks
- Maintain responsive design principles using Tailwind CSS
- Keep components modular and reusable

## Browser Support

The application is optimized for modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Contact

For questions or feedback about Chai Culture, please reach out through the contact channels available on the website.
