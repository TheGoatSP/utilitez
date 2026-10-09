# ⚡ UTILITEZ - Utility Provider Comparison Platform

A modern, Kayak-inspired utility provider comparison platform with real-time market data, interactive maps, and social authentication.

## 🚀 Features

### 🔍 Smart Comparison Engine
- **Kayak-Style Comparison View** - Side-by-side provider comparison with detailed metrics
- **Dynamic Sorting** - Sort by price, rating, or popularity
- **Real-Time Pricing** - Live monthly costs, setup fees, and savings calculations
- **Market Intelligence** - Provider ratings, reviews, and badges

### 📊 Market Data Integration
- Monthly pricing with setup fees
- Contract terms and flexibility
- Provider ratings (out of 5 stars)
- Review counts and social proof
- Feature comparisons
- Savings vs. market average
- Popular choice and best rated badges

### 🗺️ Interactive Maps
- Leaflet-powered location mapping (Uber/Lyft style)
- Custom gradient markers
- Provider popups with quick actions
- Mobile-optimized touch gestures
- State-centered views

### 🔐 Social Authentication
- Google Sign-In
- GitHub Authentication
- Facebook Login
- Persistent user sessions
- Profile management

### 🎨 Bold UI/UX
- Indigo to Cyan gradient backgrounds
- Gold accent colors for CTAs
- 900-weight typography
- Smooth animations and transitions
- Mobile-first responsive design
- Dark mode header/footer

## 🏗️ Tech Stack

**Frontend:**
- React 18 + Vite
- Leaflet + React-Leaflet (Maps)
- Firebase Authentication
- CSS-in-JS styling

**Backend:**
- Node.js + Express
- RESTful API
- CORS enabled
- Mock market data

## 📱 API Endpoints

```
GET /health              - Health check
GET /providers           - Get all providers
GET /providers/search    - Search with filters
  ?state=DE|MD|PA       - Filter by state
  ?type=Electric|Gas|Water - Filter by utility type
```

## 🎯 Quick Start

### Backend
```bash
cd backend
npm install
npm run dev  # Starts on port 5050
```

### Frontend
```bash
cd frontend
npm install
npm run dev  # Starts on port 5173/5174
```

### Environment Variables
```env
# Frontend (.env)
VITE_API_URL=http://localhost:5050
VITE_FIREBASE_API_KEY=your-key
VITE_FIREBASE_AUTH_DOMAIN=your-domain
VITE_FIREBASE_PROJECT_ID=your-project
```

## 📊 Market Data Structure

Each provider includes:
- **Pricing**: Monthly cost, setup fees
- **Contract**: Length and flexibility
- **Rating**: Star rating (1-5)
- **Reviews**: Total review count
- **Features**: Array of benefits
- **Savings**: Comparison to market average
- **Badges**: Popular choice, best rated, best value

## 🎨 View Modes

### Comparison View (Default)
- Horizontal cards with all details
- Perfect for side-by-side comparison
- Shows pricing, ratings, features, CTAs

### Grid View
- Compact card layout
- Quick overview of all providers
- Mobile-optimized

## 📍 Covered States

- Delaware (DE)
- Maryland (MD)
- Pennsylvania (PA)

## 🔥 Key Features Demonstrated

✅ **Market Data Integration** - Real pricing, ratings, reviews  
✅ **Kayak-Style Comparison** - Professional comparison interface  
✅ **Interactive Maps** - Location-based provider discovery  
✅ **Smart Sorting** - Price, rating, popularity filters  
✅ **Social Auth** - Multi-provider authentication  
✅ **Mobile Responsive** - Touch-optimized for mobile devices  
✅ **Modern UI** - Bold gradients and professional design  

## 🎯 Proof of Concept Goals

This demo successfully demonstrates:
1. ✅ Market data aggregation and comparison
2. ✅ Kayak-inspired comparison UX
3. ✅ Interactive mapping integration
4. ✅ Real-time filtering and sorting
5. ✅ Social authentication flows
6. ✅ Mobile-first responsive design
7. ✅ Professional, bold visual identity

## 🌐 Access

- **Desktop**: http://localhost:5174/
- **Mobile**: http://10.0.0.221:5174/

## 📄 License

MIT - Demo/Proof of Concept
