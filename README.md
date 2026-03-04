# StrikeTrack 🎳

A premium, Progressive Web App (PWA) designed for bowlers to track performance, manage their arsenal, and analyze scoring patterns with a sleek, modern interface.

![StrikeTrack Logo](public/vite.svg)

## 🌟 Key Features

- **Dashboard**: Quick overview of your bowling statistics and recent performance.
- **Arsenal Manager**: Track and manage your bowling balls, linking them to specific game performance.
- **Frame-by-Frame Entry**: Intuitive visual pin picker for precise frame tracking.
- **Advanced Analytics**: Identify scoring patterns and ball performance breakdowns.
- **PWA Ready**: Installable on mobile and desktop for offline use.

## 🚀 Tech Stack

- **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **State & Storage**: [Dexie.js](https://dexie.org/) (IndexedDB wrapper)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS with modern Glassmorphism and Neon aesthetics.
- **Offline Support**: [Vite PWA Plugin](https://vite-pwa-org.netlify.app/)

## 📂 Project Structure

```text
strike-track/
├── public/          # Static assets
├── src/
│   ├── components/  # React components (Dashboard, Arsenal, etc.)
│   ├── db.js        # Dexie database configuration
│   ├── scoring.js   # Bowling score calculation logic
│   ├── App.jsx      # Main application entry and routing
│   └── index.css    # Global styles and design system
├── index.html       # HTML entry point
└── vite.config.js   # Vite and PWA configuration
```

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd strike-track
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 📈 Roadmap

- [ ] Multi-game series tracking.
- [ ] Historical pattern analysis.
- [ ] Deep ball performance metrics.
- [ ] Cloud synchronization.

---

Built with ❤️ for bowlers who want to elevate their game.
