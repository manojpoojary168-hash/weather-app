# Weather App

React frontend that shows current weather using the [Weatherstack API](https://docs.apilayer.com/weatherstack/docs/api-documentation).

## Features

- **City search** – Enter a city name to get current weather
- **Temperature** – Shown in Celsius, Fahrenheit, or Kelvin (via filters)
- **Weather description** – Short text from the API
- **Weather icon** – Image from the API for the current condition
- **Location filters** – Temperature unit (°C / °F / K) and description language

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Ensure `.env` contains your Weatherstack API key:
   ```
   VITE_WEATHERSTACK_API_KEY=your_key_here
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```
4. Open the URL shown (e.g. http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # preview production build
```

## Deploy

The app is a static site (output in `dist/`). Deploy to any static host.

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/weather-app.git
git push -u origin main
```

### 2. Deploy on Vercel (recommended)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New** → **Project** and import your repo.
3. Leave **Framework Preset** as Vite; **Build Command** `npm run build`; **Output Directory** `dist`.
4. Under **Environment Variables**, add:
   - **Name:** `VITE_WEATHERSTACK_API_KEY`  
   - **Value:** your Weatherstack API key
5. Click **Deploy**. Your app will get a URL like `https://your-app.vercel.app`.

### 3. Deploy on Netlify

1. Go to [netlify.com](https://netlify.com) and sign in (e.g. with GitHub).
2. **Add new site** → **Import an existing project** → connect your repo.
3. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Under **Site settings** → **Environment variables**, add `VITE_WEATHERSTACK_API_KEY` with your API key.
5. Deploy. You’ll get a URL like `https://your-site.netlify.app`.

**Important:** Set `VITE_WEATHERSTACK_API_KEY` on the host (Vercel/Netlify). Vite bakes env vars into the build, so the key must be set there for production.

## API

Uses Weatherstack **Current** endpoint: `https://api.weatherstack.com/current` with `access_key`, `query`, and optional `units` and `language`.
