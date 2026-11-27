# AirAware AI — Urban Air Quality & Personal Action Platform

> **Understand the air. Improve your actions. Breathe better.**

AirAware AI is an AI-powered urban air-quality awareness and personal action platform that transforms raw atmospheric and pollutant data into actionable daily decisions, personalized routines, and impactful community environmental habits.

---

## 🌟 Core Modules & Features

### 1. Home Dashboard
- **Live AQI Hero Card:** Instant real-time Air Quality Index, category color code, status description, and dominant pollutant.
- **Today's AI Insight:** Context-aware, Gemini-powered 1–2 sentence health summary for the day.
- **Featured Daily Clean-Air Challenge:** Daily actionable environmental habit with points and completion trigger.
- **Quick Navigation:** Instant shortcuts to Planner, AI Chat, Actions, Learning Hub, and Health Guide.
- **Pollutant Breakdown Grid:** Live concentrations for PM2.5, PM10, NO2, SO2, CO, and O3 compared against CPCB safe threshold standards.
- **24-Hour Trends Chart:** Responsive Recharts area visualization showing hourly AQI and PM2.5 variations over the past 24 hours.

### 2. City Search & Air Quality Explorer
- **Global & Indian City Search:** Instant geocoded city lookup supporting over 10,000 cities worldwide (Delhi, Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad, London, New York, etc.).
- **Geolocation Integration:** "Use My Current Location" button for immediate nearby air monitoring.
- **Official Indian CPCB NAQI Scale:** Full categorization table (Good, Satisfactory, Moderate, Poor, Very Poor, Severe) with physiological impacts and precautions.
- **Head-to-Head City Comparison Tool:** Select any two cities and view side-by-side AQI, PM2.5, PM10, weather metrics, and an automated cleaner-city verdict.

### 3. AI Personalized Daily Planner
- **Multi-Activity Selection:** Select planned activities (Morning run, walking, cycling, commute, outdoor work, errands, children's outdoor play, evening walk).
- **Profile Inputs:** Age bracket, commute mode, daily outdoor exposure hours, and respiratory sensitivity settings.
- **Structured AI Generation:** Generates customized morning, afternoon, and evening safe windows, activity alternatives (e.g. indoor cardio replacements), and scientific explanations.

### 4. AI Air Assistant Chatbot
- **Interactive Chat Interface:** Natural conversation with Markdown support, persistent context (city, AQI, temperature, weather), and auto-scrolling.
- **Suggested Prompts:** Contextual starter chips (e.g. "Is it safe to run outdoors today?", "Explain today's AQI", "What is PM2.5?").
- **Clear & Friendly Guidance:** Explains complex environmental science in non-jargon, practical language with safety disclaimers.

### 5. Daily Clean-Air Actions & Gamification
- **30+ Curated Challenges:** Filterable collection across Transportation, Energy, Waste, Home, Awareness, Community, and Green Habits.
- **Gamified Rewards:** Daily streaks, cumulative points, and achievement badges (*Clean Air Pioneer*, *Consistent Guardian*, *Weekly Champion*, *Century Contributor*, *Urban Atmosphere Hero*).
- **Celebratory Feedback:** Dynamic confetti animations upon completing challenges.

### 6. Share Your Clean-Air Action
- **Branded Achievement Card:** High-contrast, clean-air badge card with completion timestamp and points earned.
- **Multi-Channel Sharing:** Instant native browser sharing, 1-click clipboard text copying, and HTML5 canvas image download (`.png`).

### 7. Pollution Learning Hub
- **Searchable Knowledge Articles:** Scientific guides on PM2.5 vs PM10, Indian NAQI calculation, winter thermal inversions, ground-level ozone, and indoor air quality.
- **Interactive Myth vs. Fact:** Reveal cards dispelling common urban pollution myths.
- **Air Quality IQ Quiz:** 4-question interactive knowledge test with instant scoring and detailed answer explanations.

### 8. Health & Protection Guide
- **4 Protection Pillars:** Outdoor precautions, indoor air sanctuaries, commuting safety (vehicle recirculation AC mode), and vulnerable groups (asthma, children, elderly, pregnancy).
- **Mask Comparison Matrix:** Filtration efficiency and facial seal analysis comparing N95/FFP2 vs 3-ply surgical vs cloth masks.
- **Medical Disclaimer:** Clear educational statement encouraging clinical consultation for serious symptoms.

### 9. User Profile & Settings
- **Guest-First Experience:** Full functionality available without mandatory account registration.
- **Customizable Preferences:** Editable display name, default home city, commute mode, and sensitivity level.

---

## 🛠 Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router 7, Lucide Icons, Recharts, Canvas Confetti.
- **Backend:** Node.js, Express, TypeScript, TSX, Axios, CORS, Dotenv.
- **AI Engine:** Google Gemini API (`@google/generative-ai`) with structured JSON schema output and deterministic environmental rule-based fallback.
- **Database & Storage:** MongoDB / Mongoose with built-in in-memory fallback for zero-dependency local setup.
- **External Data Providers:**
  - **Open-Meteo Air Quality API:** Real-time global criteria pollutant concentrations (PM2.5, PM10, NO2, SO2, CO, O3) and 24-hr historical curves.
  - **Open-Meteo Weather API:** Real-time temperature, humidity, wind speed, and meteorological conditions.
  - **Open-Meteo Geocoding API:** Fast worldwide city and state location resolver.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation
1. Clone the repository and install dependencies:
   ```bash
   # Install client dependencies
   cd client
   npm install

   # Install server dependencies
   cd ../server
   npm install
   ```

2. Configure environment variables in `server/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/airaware
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   *(Note: The server operates automatically in fallback mode with realistic demo data and deterministic AI recommendations if no Gemini key or MongoDB instance is provided.)*

### Running the Application Locally
Open two terminal windows:

**Terminal 1 (Backend Server):**
```bash
cd server
npm run dev
# Server will start on http://localhost:5000
```

**Terminal 2 (Frontend Client):**
```bash
cd client
npm run dev
# Vite dev server will start on http://localhost:5173
```

Navigate to `http://localhost:5173` in your web browser.

---

## 🧪 Production Build & Testing

- **Client Build:**
  ```bash
  cd client
  npm run build
  # Generates optimized production assets in client/dist/
  ```

- **Server Build:**
  ```bash
  cd server
  npm run build
  # Compiles TypeScript into server/dist/
  ```

- **Run Automated API Verification Suite:**
  ```bash
  cd server
  node self_test.mjs
  ```

---

## 🛡️ Privacy & Health Disclaimers
- AirAware AI never stores or sells personal tracking telemetry or sensitive medical diagnoses.
- The platform provides environmental education and lifestyle adaptation guidance based on publicly reported AQI data. It is not a substitute for professional clinical medical advice.
