# 808 Studio - E-commerce Fashion Website

A modern, responsive e-commerce website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Clean, minimalist interface with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Shopping Cart**: Full cart functionality with Zustand state management
- **Product Catalog**: Browse and filter products by category
- **Smooth Animations**: Beautiful transitions powered by Framer Motion
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first styling with custom design system

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **React Router** - Client-side routing
- **Zustand** - Lightweight state management
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── nav/          # Navigation components
│   ├── products/     # Product-related components
│   └── cart/         # Shopping cart components
├── pages/            # Page components
├── store/            # Zustand stores
├── data/             # Static data files
├── lib/              # Utility functions
└── hooks/            # Custom React hooks
```

## 🎨 Design System

### Colors
- **Primary**: Modern blue tones
- **Secondary**: Neutral grays
- **Accent**: Vibrant highlights
- **Background**: Clean whites and light grays

### Typography
- **Headings**: Bold, modern sans-serif
- **Body**: Clean, readable text
- **UI**: Consistent sizing and spacing

### Components
- **Buttons**: Multiple variants with hover states
- **Cards**: Product cards with hover effects
- **Navigation**: Responsive navigation with mobile menu
- **Cart**: Slide-out cart with smooth animations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 808-studio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

## 🛒 Shopping Cart Features

- Add/remove products
- Update quantities
- Persistent storage
- Real-time total calculation
- Smooth animations

## 🎭 Animations

- **Page Transitions**: Smooth route changes
- **Hover Effects**: Interactive product cards
- **Loading States**: Elegant loading animations
- **Cart Animations**: Slide-in cart with item animations

## 🔧 Customization

### Adding New Products
Edit `src/data/products.json` to add new products:

```json
{
  "id": "unique-id",
  "name": "Product Name",
  "price": 29.99,
  "image": "/path/to/image.jpg",
  "description": "Product description",
  "category": "Category",
  "sizes": ["S", "M", "L"],
  "colors": ["Red", "Blue"],
  "inStock": true,
  "featured": false
}
```

### Styling
- Modify `tailwind.config.js` for theme customization
- Update CSS variables in `src/index.css`
- Add custom components in `src/components/ui/`

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 📈 Performance

- **Lazy Loading**: Images and components load on demand
- **Code Splitting**: Automatic route-based splitting
- **Optimized Images**: WebP format with fallbacks
- **Minimal Bundle**: Tree-shaking and dead code elimination

## 🔒 Security

- **Type Safety**: Full TypeScript coverage
- **Input Validation**: Form validation and sanitization
- **XSS Protection**: React's built-in XSS protection
- **HTTPS**: Secure connections in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Radix UI** for accessible components
- **Tailwind CSS** for the design system
- **Framer Motion** for smooth animations
- **React Router** for client-side routing
- **Zustand** for state management

---

**Built with ❤️ for 808 Studio**