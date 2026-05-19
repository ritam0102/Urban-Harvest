# Urban Harvest - Food Delivery Admin Dashboard

A modern, fully-functional admin dashboard for a food delivery platform built with React, Redux Toolkit, and Vite. Features a clean UI with an earthy, fresh food brand aesthetic.

## 📋 Project Overview

Urban Harvest is a responsive, single-page application designed to manage food delivery operations. The dashboard provides real-time insights into orders, product management, and key performance metrics through an intuitive interface.

**Key Features:**
- 🔐 Secure authentication system
- 📊 Real-time dashboard with key metrics
- 🛒 Product management with search & filter
- 📦 Order tracking and management
- 📱 Fully responsive design (mobile, tablet, desktop)
- ✨ Smooth animations and transitions
- 🌿 Earthy, professional color palette

## 🛠 Tech Stack

- **Frontend Framework:** React 18.2.0
- **State Management:** Redux Toolkit 1.9.7
- **Routing:** React Router DOM v6
- **Build Tool:** Vite 5.0.8
- **Styling:** CSS3 with custom design system
- **Font:** Google Fonts (Plus Jakarta Sans, Fraunces)

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd urban-harvest
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🔑 Login Credentials

Use the following credentials to access the dashboard:

- **Email:** `admin@urbanharvest.com`
- **Password:** `admin123`

## 📁 Project Structure

```
urban-harvest/
├── src/
│   ├── assets/              # Static assets and images
│   ├── components/          # Reusable React components
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   ├── Header.jsx       # Page header with search
│   │   ├── StatCard.jsx     # Dashboard stat cards
│   │   ├── ProductCard.jsx  # Product grid card
│   │   ├── OrderTable.jsx   # Orders table component
│   │   ├── SearchBar.jsx    # Product search bar
│   │   └── ProtectedRoute.jsx # Protected route wrapper
│   ├── pages/               # Page components
│   │   ├── Login.jsx        # Login page
│   │   ├── Dashboard.jsx    # Dashboard page
│   │   └── Products.jsx     # Product management page
│   ├── store/               # Redux store setup
│   │   ├── index.js         # Store configuration
│   │   └── slices/          # Redux slices
│   │       ├── authSlice.js      # Authentication state
│   │       ├── ordersSlice.js    # Orders state
│   │       └── productsSlice.js  # Products state
│   ├── data/                # Mock data
│   │   └── mockData.js      # Sample orders, products, stats
│   ├── styles/              # Component-specific styles
│   │   ├── login.css
│   │   ├── sidebar.css
│   │   ├── header.css
│   │   ├── statcard.css
│   │   ├── ordertable.css
│   │   ├── productcard.css
│   │   ├── searchbar.css
│   │   ├── dashboard.css
│   │   └── products.css
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── .gitignore              # Git ignore rules
```

## 🎨 Color Palette

The application uses a cohesive, earthy color scheme designed for a fresh food brand:

- **Primary Green:** `#2D6A4F` - Deep, trusted green
- **Accent Green:** `#52B788` - Fresh, vibrant accent
- **Background:** `#F8F9FA` - Clean, light background
- **Card Background:** `#FFFFFF` - White card surfaces
- **Text:** `#1B1B1B` - Dark text
- **Danger:** `#E63946` - Red for errors/cancellations
- **Warning:** `#F4A261` - Orange for warnings
- **Success:** `#52B788` - Green for success states

## 📱 Responsive Breakpoints

The application is optimized for:
- **Mobile:** 375px and up
- **Tablet:** 768px and up
- **Desktop:** 1280px and up

## 🔐 Authentication Flow

1. Users land on the `/login` page
2. Enter credentials (demo: admin@urbanharvest.com / admin123)
3. Redux validates credentials and stores auth state
4. Redirect to `/dashboard` on success
5. ProtectedRoute component prevents unauthorized access

## 🎯 Main Pages

### 1. Login Page (`/login`)
- Clean, centered card design
- Email and password inputs
- Show/hide password toggle
- Remember me checkbox
- Demo credentials display
- Error handling for invalid login

### 2. Dashboard (`/dashboard`)
- 4 stat cards (Total Orders, Revenue, Active Users, Pending Deliveries)
- Recent Orders table (top 5 orders)
- Responsive grid layout
- Smooth animations on mount
- Real-time metric displays

### 3. Product Management (`/products`)
- Product grid with 3-column layout
- Search functionality (real-time filtering)
- Filter buttons (All, Available, Out of Stock)
- Product cards with image, name, category, price, and stock status
- Edit and Delete product actions
- Responsive grid (2 cols tablet, 1 col mobile)

## 🔧 Redux Store Structure

### Auth Slice
```javascript
{
  isAuthenticated: boolean,
  user: { email, name } | null,
  error: string | null
}
```

### Orders Slice
```javascript
{
  orders: [
    { id, customerName, item, amount, status, date }
  ]
}
```

### Products Slice
```javascript
{
  products: [...],
  searchTerm: string,
  filterStatus: "All" | "Available" | "Out of Stock"
}
```

## 🚀 Key Features Implemented

✅ **Authentication System**
- Login validation with hardcoded credentials
- Redux state management for auth
- Protected routes with redirect

✅ **Dashboard Analytics**
- 4 key performance indicators
- Recent orders table
- Real-time metric display
- Fade-in animations on component mount

✅ **Product Management**
- Full CRUD operations (Create mock, Read, Update UI, Delete)
- Real-time search across products
- Multi-filter system (status-based)
- Responsive product grid
- Stock status indicators

✅ **Responsive Design**
- Mobile-first approach
- Collapsible sidebar on mobile
- Responsive grid layouts
- Touch-friendly button sizes
- Optimized for all screen sizes

✅ **Animations & Transitions**
- Stat card fade-in + slide-up on mount
- Hover effects on cards (lift animation)
- Product card hover scale effect
- Smooth page transitions
- Button hover states

## 📊 Mock Data

The application includes comprehensive mock data:
- **10 orders** with varying statuses (Delivered, Pending, Cancelled)
- **12 products** across multiple categories (Vegetables, Fruits, Herbs, Dairy)
- **4 key stats** for dashboard overview
- All data loaded from `src/data/mockData.js`

## 🎭 Component Features

### Sidebar
- Fixed navigation menu
- Active link highlighting
- Logout functionality
- Mobile-friendly collapse

### Header
- Page title display
- Search functionality
- Notification bell icon
- User avatar with generated avatar URL
- Mobile menu toggle

### Stat Cards
- Icon + metric display
- Hover lift animation
- Staggered entrance animation
- Responsive layout

### Product Cards
- Image preview
- Stock status badge
- Category and price
- Edit/Delete actions
- Hover scale effect

### Order Table
- Sortable columns
- Status-based color coding
- Date formatting
- Mobile-friendly card view

## 🔄 State Management Flow

```
User Login
  ↓
Dispatch login(credentials) to authSlice
  ↓
Redux validates credentials
  ↓
Set isAuthenticated + user state
  ↓
ProtectedRoute checks auth state
  ↓
Navigate to Dashboard
  ↓
useSelector retrieves data from store
  ↓
Components render with live data
```

## 🎨 Styling Approach

- CSS Modules structure for component isolation
- CSS variables for consistent theming
- Flexbox and CSS Grid for layouts
- Mobile-first responsive design
- Hardware-accelerated animations
- Semantic color classes for status indicators

## 📝 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔮 Future Enhancements

- Backend API integration
- Real database connection
- Advanced analytics dashboard
- Email notifications
- Payment integration
- Customer management
- Inventory tracking
- Order history with export
- User role management
- Dark mode toggle

## 📄 License

This project is available for educational and commercial use.

## 👨‍💻 Development Notes

- All components use functional components with React Hooks
- Redux Toolkit for simplified state management
- No TypeScript (vanilla JavaScript)
- Custom CSS (no UI frameworks like Bootstrap or Tailwind)
- Google Fonts for typography
- Placeholder images from placehold.co

## 🐛 Troubleshooting

**Port already in use:**
```bash
# Vite will automatically use the next available port
npm run dev
```

**Dependencies not installing:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
npm install
```

**Build fails:**
```bash
# Ensure you have Node v16+
node --version

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

Built with ❤️ for fresh food delivery excellence.
