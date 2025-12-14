# LAX Shuttle Stops Dashboard

A real-time dashboard for LAX airport shuttle bus operations, built with React, TypeScript, Tailwind CSS, and Leaflet. This dashboard provides comprehensive monitoring of shuttle operations including live tracking, occupancy monitoring, passenger analytics, baggage detection, and service KPIs.

![Dashboard Preview](https://via.placeholder.com/800x400/0a1628/ffffff?text=LAX+Shuttle+Dashboard)

## Features

- **Real-time Map Visualization**: Interactive Leaflet map showing shuttle routes, stops, and bus positions using OpenStreetMap tiles
- **Live Shuttle Tracking**: Real-time bus positions with smooth movement simulation along customizable routes
- **Route Editing**: Click-to-edit route modification directly on the map
- **Next Buses Panel**: Live bus arrivals with occupancy, accessibility, and on-time status filtering
- **Passenger Profiles**: Employee vs passenger counts with wheelchair rider tracking
- **Baggage Detection**: Total bags, oversized bags, and anomaly alerts with age tracking
- **Service KPIs**: Stop wait times, bus occupancy, on-time performance, and accessibility coverage with formula definitions
- **Trend Visualizations**: On-time performance trends and average wait times per stop
- **Dark Theme**: Modern dark UI matching VisionX design system

## Tech Stack

- **React 18** with functional components and hooks
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React-Leaflet + Leaflet** for map visualization
- **OpenStreetMap** tiles (no API keys required)
- **Vite** for fast build tooling

## Prerequisites

- **Node.js** >= 16.0.0
- **npm** >= 8.0.0 (or yarn/pnpm)

## Quick Start

### Installation

1. **Clone or download** this repository:
   ```bash
   git clone <repository-url>
   cd LLava_3
   ```

   Or download and extract the ZIP file.

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This will install all required packages including React, Leaflet, Tailwind CSS, and build tools.

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

The dev server includes:
- Hot module replacement (HMR) for instant updates
- TypeScript type checking
- Fast refresh for React components

### Production Build

Build the application for production:

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Deployment

### Static Hosting

The built application is a static site that can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist/` folder
- **GitHub Pages**: Push `dist/` to `gh-pages` branch
- **AWS S3 + CloudFront**: Upload `dist/` to S3 bucket
- **Any web server**: Copy `dist/` contents to your web root

### Environment Variables

Currently, no environment variables are required. The application uses:
- OpenStreetMap tiles (no API key needed)
- Simulated data (no backend required)

## Project Structure

```
lax-shuttle-dashboard/
├── src/
│   ├── components/
│   │   ├── Header.tsx              # Top bar with live clock and status
│   │   ├── ShuttleMap.tsx          # Leaflet map with routes, stops, and buses
│   │   ├── NextBusesPanel.tsx      # Upcoming buses list with filters
│   │   ├── PassengerProfilesPanel.tsx  # Passenger counts and breakdown
│   │   ├── BaggageWidget.tsx       # Baggage detection and anomalies
│   │   ├── KpiPanel.tsx           # Service KPIs with formulas
│   │   ├── TrendsPanel.tsx        # Trend charts and visualizations
│   │   └── Dashboard.tsx          # Main dashboard container
│   ├── hooks/
│   │   ├── useSimulatedShuttles.ts # Shuttle movement simulation
│   │   ├── usePassengerProfiles.ts # Passenger profile calculations
│   │   ├── useBaggageStats.ts      # Baggage stats with anomaly generation
│   │   └── useKpiMetrics.ts        # KPI calculations with smoothing
│   ├── utils/
│   │   └── leafletIcons.ts         # Leaflet icon path fix for bundlers
│   ├── mapData.ts                  # Route coordinates and stop definitions
│   ├── types.ts                    # TypeScript type definitions
│   ├── App.tsx                     # Root component
│   ├── main.tsx                    # React entry point
│   └── index.css                   # Tailwind CSS imports
├── public/                         # Static assets (if any)
├── index.html                      # HTML entry point
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite build configuration
├── tailwind.config.js              # Tailwind CSS configuration
└── README.md                       # This file
```

## Key Features Explained

### Map & Route Simulation

- **Route Loop**: Defined in `src/mapData.ts` as a closed loop around LAX terminals
- **Shuttle Movement**: Uses parametric position along the route with smooth interpolation
- **Position Interpolation**: Shuttles move at realistic speeds (25-35 km/h) with smooth transitions
- **Next Stop Detection**: Automatically finds nearest stop ahead along the route
- **Route Editing**: Click "Edit Route" to modify the shuttle path directly on the map

### Real-time Updates

- **Shuttles**: Update every 1.5 seconds with position, occupancy, and status changes
- **Passenger Profiles**: Calculated from shuttle occupancy with smoothing
- **Baggage Stats**: Update every 15 seconds with random walk and anomaly generation
- **KPIs**: Smooth transitions using exponential smoothing to prevent glitching

### Leaflet Integration

- **Icon Fix**: `leafletIcons.ts` fixes default marker icon paths for Vite/Webpack bundlers
- **Custom Icons**: Stop markers use numbered circles; bus markers use custom SVG icons
- **OSM Tiles**: Uses OpenStreetMap tiles (no API key required)

## Data Models

All types are defined in `src/types.ts`:

- `Stop`: Stop locations with order and coordinates
- `Shuttle`: Shuttle state with position, occupancy, accessibility, and status
- `PassengerProfileSummary`: Employee/passenger breakdown
- `BaggageStats`: Bag counts with anomaly flags
- `KpiMetrics`: Service performance metrics
- `TimePoint`: Trend data points

## Color Scheme

The dashboard uses a dark theme matching VisionX design system:

- **Background**: Dark blue (`#0a1628`)
- **Panels**: Darker blue/gray (`#1a2332`, `#1e293b`)
- **Accent Colors**:
  - **Blue** (`#3b82f6`): Map, Next Buses, primary metrics
  - **Green** (`#10b981`): Passenger Profiles, Trends, positive indicators
  - **Yellow/Amber** (`#f59e0b`): Baggage Detection, warnings
  - **Red** (`#ef4444`): Alerts, high occupancy, negative indicators
  - **Purple** (`#8b5cf6`): Accessibility features

## Customization

### Modifying Routes

Edit `src/mapData.ts` to change:
- Route coordinates
- Stop locations and names
- Number of stops

### Adjusting Update Intervals

Edit the hooks in `src/hooks/`:
- `useSimulatedShuttles.ts`: Shuttle update frequency (default: 1500ms)
- `useBaggageStats.ts`: Baggage update frequency (default: 15000ms)

### Styling

The dashboard uses Tailwind CSS. Modify:
- `tailwind.config.js` for theme customization
- Component files for specific styling changes
- `src/index.css` for global styles

## Troubleshooting

### Map Not Loading

- Ensure `leaflet/dist/leaflet.css` is imported (already in `main.tsx`)
- Check browser console for errors
- Verify internet connection (OSM tiles require internet)

### Build Errors

- Run `npm install` to ensure all dependencies are installed
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be >= 16)

### TypeScript Errors

- Run `npm run build` to see all type errors
- Ensure all files in `src/` have proper TypeScript types

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or contributions, please open an issue on the repository.

## Version History

- **1.0.0** (Current): Initial release with full dashboard functionality
  - Real-time shuttle tracking
  - Route editing
  - KPI monitoring
  - Passenger analytics
  - Baggage detection

---

Built with ❤️ by the HCLTech VisionX Team
