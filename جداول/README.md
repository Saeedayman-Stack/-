# خبرتك | Khebratek

A world-class SaaS platform connecting experts with clients through intelligent matching and a structured ticket system.

## Features

### Core Features
- 🌍 **Bilingual Support**: Full Arabic/English with RTL support
- 🔍 **Advanced Search**: Autocomplete, search history, smart suggestions
- 👤 **Expert Profiles**: Professional profiles with tags, offers, and ratings
- 🎫 **Ticket System**: Organized ticket-based communication
- 💬 **Enhanced Chat**: Typing indicators, read receipts, smooth animations
- ⭐ **Reviews & Ratings**: Interactive rating system with animations
- 🛡️ **Security**: Profanity filtering, moderation, and privacy controls
- 👨‍💼 **Admin Panel**: Complete admin dashboard for management

### Premium Features
- 🌙 **Dark Mode**: System preference detection with smooth transitions
- 💾 **Saved Filters**: Save and load filter combinations
- ✨ **Animations**: Framer Motion powered smooth animations
- 📊 **State Management**: Zustand for global state
- 🔄 **Data Fetching**: React Query for smart caching
- 🎯 **Error Handling**: Beautiful error boundaries
- 🔔 **Notifications**: Toast notifications for user feedback
- ⚡ **Performance**: Optimized with code splitting and lazy loading

## Tech Stack

### Core
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (with Dark Mode)
- **Database**: PostgreSQL (schema ready)
- **Real-time**: WebSocket/Supabase Realtime (ready)
- **Icons**: Lucide React

### Advanced
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Data Fetching**: React Query (TanStack Query)
- **Notifications**: React Hot Toast
- **Theme**: next-themes
- **Forms**: React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Landing page
│   ├── search/            # Search page
│   ├── expert/            # Expert profile pages
│   └── ticket/            # Ticket chat pages
├── components/            # React components
│   ├── landing/           # Landing page components
│   ├── search/            # Search components
│   ├── expert/            # Expert profile components
│   ├── ticket/            # Ticket components
│   └── layout/            # Layout components
├── contexts/              # React contexts
│   └── LanguageContext.tsx
├── docs/                  # Documentation
│   ├── DATABASE_SCHEMA.md
│   ├── API_ENDPOINTS.md
│   ├── SITEMAP.md
│   ├── DESIGN_SYSTEM.md
│   └── ROADMAP.md
└── public/                # Static assets
```

## Documentation

- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [API Endpoints](./docs/API_ENDPOINTS.md)
- [Sitemap & User Flows](./docs/SITEMAP.md)
- [Design System](./docs/DESIGN_SYSTEM.md)
- [Development Roadmap](./docs/ROADMAP.md)
- [Advanced Features](./docs/ADVANCED_FEATURES.md) ⭐ NEW

## Key Pages

### Public Pages
- `/` - Landing page
- `/search` - Expert search
- `/expert/:id` - Expert profile

### Client Pages
- `/my-requests` - Client tickets
- `/ticket/:id` - Ticket chat

### Expert Pages
- `/my-tickets` - Expert tickets
- `/expert/profile/edit` - Edit profile

### Admin Pages
- `/admin` - Admin dashboard
- `/admin/users` - User management
- `/admin/tickets` - Ticket monitoring

## Design Philosophy

**Minimal Luxury**: Clean, spacious design with premium feel, subtle micro-interactions, and excellent typography.

## Language Support

- **Arabic (RTL)**: Full RTL support with Cairo font
- **English (LTR)**: Inter font
- Language switcher in header (persists to localStorage)

## Development Roadmap

See [ROADMAP.md](./docs/ROADMAP.md) for detailed development phases.

### Current Status: Premium Frontend Complete

✅ Landing page with animations  
✅ Advanced search with autocomplete  
✅ Enhanced expert cards with hover effects  
✅ Premium ticket chat with typing indicators  
✅ Dark mode support  
✅ Saved filters  
✅ Error boundaries  
✅ State management  
✅ Performance optimizations  
✅ Complete documentation  

### Next Steps

- [ ] Backend API integration
- [ ] Authentication system
- [ ] Database setup
- [ ] Real-time chat (WebSocket)
- [ ] File uploads
- [ ] Admin panel

## Contributing

This is a private project. For questions or suggestions, please contact the development team.

## License

Proprietary - All rights reserved

---

Built with ❤️ for connecting experts and clients worldwide.

