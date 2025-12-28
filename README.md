# Market Dashboard

A minimal full-stack application that bridges Python (FastAPI) to Next.js with real-time market data visualization.

## Quick Start

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

Visit http://localhost:3000 to see the dashboard.

## Features

- **FastAPI Backend**: Wraps the market_engine.py script in a clean REST endpoint
- **Next.js Frontend**: Fetches data and renders multi-line chart with Price, SMA_5, and SMA_10
- **Ribbon Logic**: Visual indicator shows Green when SMA_5 > SMA_10 (Bullish), Red otherwise (Bearish)
- **Real-time Updates**: Refresh button to get new market data
- **Freemium Model**: 
  - **Locked State**: Last 20 data points are hidden by default for free users
  - **Subscribe Overlay**: Professional overlay with "Subscribe to Unlock" CTA over locked area
  - **Instant Unlock**: "Simulate Payment" button reveals full data without page reload
  - **Premium Status**: Visual indicator when premium is active
- **Clean Architecture**: No over-engineering - just the essentials

## API Endpoints

- `GET /market-data?steps=100&start_price=1000` - Returns market data with moving averages
- `GET /` - Health check

## Chart Features

- Interactive tooltips with formatted timestamps
- Legend for all three lines (Price, SMA 5, SMA 10)
- Responsive design
- Ribbon color indicator at the top
- **Freemium Logic**: 
  - Free users see truncated data (first 30 of 50 data points)
  - Locked area overlay with blur effect and professional CTA
  - Instant premium upgrade simulation
  - Smooth state transitions without page reload