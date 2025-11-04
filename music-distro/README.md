# MusicDistro - Music Distribution Platform

A comprehensive music distribution web application similar to DistroKid, built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🎵 Core Functionality
- **Music Distribution**: Upload and distribute music to 150+ streaming platforms
- **Multi-Step Upload**: Intuitive upload workflow with track info, file upload, and platform selection
- **Release Management**: View, manage, and track all your music releases
- **Real-Time Analytics**: Track streams, earnings, and audience insights
- **Multiple Pricing Plans**: Free, Standard ($19.99/year), and Premium ($49.99/year) tiers

### 📊 Dashboard Features
- **Overview Dashboard**: Quick stats on releases, streams, and earnings
- **Upload Workflow**: 3-step process for uploading new releases
- **Releases Page**: Manage all releases with filtering by status (Live, Processing, Failed)
- **Analytics Page**: Detailed performance metrics, platform breakdown, and geographic distribution
- **Settings Page**: Profile management, subscription plans, payment settings, and notifications

### 🎨 Design
- Modern, responsive UI with gradient backgrounds
- Dark theme optimized for music industry aesthetics
- Smooth transitions and interactive elements
- Mobile-friendly design

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks + Local Storage
- **Routing**: Next.js App Router

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd music-distro
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
music-distro/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── login/
│   │   └── page.tsx               # Login page
│   ├── signup/
│   │   └── page.tsx               # Signup page
│   └── dashboard/
│       ├── layout.tsx             # Dashboard layout with sidebar
│       ├── page.tsx               # Dashboard overview
│       ├── upload/
│       │   └── page.tsx           # Upload workflow
│       ├── releases/
│       │   └── page.tsx           # Releases management
│       ├── analytics/
│       │   └── page.tsx           # Analytics & earnings
│       └── settings/
│           └── page.tsx           # Account settings
├── public/                         # Static assets
└── package.json
```

## Features Breakdown

### Landing Page
- Hero section with call-to-action
- Features showcase (6 key features)
- Pricing comparison (3 tiers)
- Platform logos
- Footer with navigation

### Authentication
- Login page with form validation
- Signup page with plan selection
- Local storage-based authentication (demo)

### Dashboard
- Sidebar navigation
- Overview with stats cards
- Quick actions
- Recent releases list
- Platform distribution

### Upload Workflow
1. **Step 1**: Track information (title, artist, album, genre, release date)
2. **Step 2**: File uploads (audio file and cover art)
3. **Step 3**: Platform selection (Spotify, Apple Music, YouTube Music, etc.)

### Releases Management
- Filter by status (All, Live, Processing, Failed)
- View detailed release information
- Delete releases
- Summary statistics

### Analytics
- Total streams and earnings
- Monthly performance charts
- Platform breakdown
- Top performing tracks
- Geographic distribution

### Settings
- Profile information
- Subscription plan management
- Payment settings
- Security options
- Notification preferences

## Data Persistence

The application uses browser Local Storage to persist:
- User authentication state
- User profile information
- Music releases
- Upload form data

## Supported Platforms

The platform distributes music to:
- Spotify
- Apple Music
- YouTube Music
- TikTok
- Amazon Music
- Deezer
- Tidal
- Pandora
- And 140+ more platforms

## Pricing Plans

### Free Plan - $0/year
- 1 release per year
- Basic analytics
- 50+ platforms
- Keep 100% royalties

### Standard Plan - $19.99/year
- Unlimited releases
- Advanced analytics
- 150+ platforms
- Keep 100% royalties
- Priority support

### Premium Plan - $49.99/year
- Everything in Standard
- Custom label name
- YouTube monetization
- Instant verification
- 24/7 priority support

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### TypeScript

The project is fully typed with TypeScript for better development experience and code quality.

### Styling

Tailwind CSS is used for all styling with a custom dark theme configuration.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration
- Real file upload to cloud storage
- Payment gateway integration
- Email notifications
- Social media integration
- Collaborative features
- Advanced analytics with charts
- Mobile app

## License

This is a demo project for educational purposes.

## Author

Built with Next.js, TypeScript, and Tailwind CSS.
