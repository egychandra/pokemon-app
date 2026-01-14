# Pokémon Web Application

A modern, responsive Pokémon web application built with React + Vite, Redux Toolkit, and Tailwind CSS. Features a complete Pokédex with search, detailed views, and smooth animations.

## 🚀 Features

### Core Features
- 📱 **Fully Responsive** - Mobile-first design with Tailwind CSS
- 🔍 **Smart Search** - Debounced search by name or ID
- 📄 **Pagination** - Smooth pagination with loading states
- 🌓 **Dark Mode** - Automatic theme detection with toggle
- ⚡ **Fast Loading** - Optimized performance with Vite

### Pokémon Features
- 🎯 **Display 20+ Pokémon** with images and basic info
- 📊 **Detailed Stats** - Visual stat bars with percentages
- 🎨 **Type Badges** - Color-coded Pokémon types

### Technical Features
- 🏗️ **Atomic Design** - Modular component architecture
- 🔄 **State Management** - Redux Toolkit with slices
- 🎨 **Styled Components** - Tailwind CSS with custom utilities
- 🔧 **Error Handling** - Comprehensive error boundaries
- 📱 **PWA Ready** - Service worker configuration
- 🔍 **SEO Optimized** - Meta tags and structured data

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS + Custom Animations
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Icons**: React Icons
- **API**: [PokeAPI](https://pokeapi.co/)
- **Code Quality**: ESLint + Prettier

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/egychandra/pokemon-app.git
   cd pokemon-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open browser**
   Navigate to http://localhost:3000

## 🏗️ Project Structure

```
src/
├── components/         # Atomic Design components
│   ├── elements/       # Basic building blocks
│   ├── blocks/         # Combined atoms
│   ├── features/       # Complex components
│   └── layouts/        # Page layouts
├── pages/              # Page components
├── store/              # Redux store
│   ├── slices/         # Redux slices
│   └── store.js        # Store configuration
└── services/           # API services
```

## 🚀 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors

## 🔧 Configuration

### Tailwind CSS
Custom configuration in `tailwind.config.js`:

- Extended color palette with Pokémon colors
- Custom animations and gradients
- Responsive breakpoints

## 🎨 UI/UX Features

- **Smooth Animations**: Fade-in, slide-up, and bounce effects
- **Loading States**: Skeleton loaders and progress indicators
- **Error States**: User-friendly error messages with retry options
- **Accessibility**: ARIA labels and keyboard navigation
- **Responsive Images**: Lazy loading with fallbacks

## 📱 Responsive Design

- **Mobile**: Single column layout, touch-friendly buttons
- **Tablet**: Two-column grid, optimized spacing
- **Desktop**: Four-column grid, hover effects
- **Large Screens**: Max-width containers, optimized reading

## 🔒 Error Handling

- **Network Errors**: Retry mechanism with exponential backoff
- **API Errors**: User-friendly error messages
- **Loading States**: Skeleton screens for better UX
- **Boundary Errors**: Error boundaries to prevent crashes

## 🚀 Performance Optimizations

- **Code Splitting**: Lazy-loaded routes
- **Image Optimization**: Lazy loading with fallbacks
- **Bundle Optimization**: Vite build optimizations
- **Memoization**: React.memo and useCallback

## 📄 API Usage

The application uses PokeAPI with:

```javascript
// Base URL
https://pokeapi.co/api/v2

// Endpoints
GET /pokemon                   // List Pokémon
GET /pokemon/{id_or_name}      // Pokémon details
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) for the amazing Pokémon data
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [React Icons](https://react-icons.github.io/react-icons/) for the icon library
- The Pokémon Company for the Pokémon universe

## 📞 Support

For support, email egy.chandra.l@gmail.com or create an issue in the GitHub repository.