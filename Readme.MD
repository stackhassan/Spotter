# Flight Search Engine

A modern, responsive flight search application built with **Next.js** (Frontend) and **FastAPI** (Backend), powered by the **Amadeus API**.

![Project Status](https://img.shields.io/badge/Status-Active-success)

## 🚀 Features

- **Real-time Flight Search**: Search one-way and round-trip flights with live results
- **Location Autocomplete**: Smart city and airport search using Amadeus reference data
- **Live Price Graph**: Visualize flight price distribution with interactive charts
- **Advanced Filtering**: Filter results by price range, number of stops, and airlines instantly
- **Responsive Design**: Mobile-first UI built with Tailwind CSS and Shadcn UI
- **Flight Details**: View detailed segment information including departure/arrival times, carriers, and duration

## 🛠️ Tech Stack

### Frontend (`flight-search-frontend`)
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Components**: Shadcn UI (Radix Primitives)
- **Charts**: Recharts
- **State Management**: React Server Components + Client Hooks
- **Icons**: Lucide React

### Backend (`flight-search-backend`)
- **Framework**: FastAPI (Python 3.9+)
- **API Integration**: Amadeus Flight Offers & Location Search APIs
- **Server**: Uvicorn
- **HTTP Client**: httpx
- **Environment**: python-dotenv

## 📋 Prerequisites

- **Docker** & **Docker Compose** (for containerized setup)
- **Node.js** 20+ and **npm** (for local frontend development)
- **Python** 3.9+ (for local backend development)
- **Amadeus API Keys** (Client ID & Client Secret) from [Amadeus for Developers](https://developers.amadeus.com/)

## 🏃‍♂️ Quick Start (Docker)

The easiest way to run the full stack is with Docker Compose.

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd tall_airline
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in `flight-search-backend/`:
   ```bash
   # flight-search-backend/.env
   AMADEUS_CLIENT_ID=your_api_key_here
   AMADEUS_CLIENT_SECRET=your_api_secret_here
   ```

3. **Run with Docker Compose**:
   ```bash
   docker-compose up --build
   ```

4. **Access the Application**:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:8000/docs](http://localhost:8000/docs) (Swagger UI)
   - Health Check: [http://localhost:8000/api/health](http://localhost:8000/api/health)

## 💻 Local Development

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd flight-search-backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r app/requirements.txt
   ```

4. **Create `.env` file**:
   ```bash
   # flight-search-backend/.env
   AMADEUS_CLIENT_ID=your_api_key_here
   AMADEUS_CLIENT_SECRET=your_api_secret_here
   ```

5. **Run the server**:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd flight-search-frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create `.env.local` file** (optional, defaults to `http://127.0.0.1:8000`):
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)
   
## 🔌 API Endpoints

### Flight Search
```
GET /api/flights/search
```

**Query Parameters:**
- `origin` (required): Origin IATA code (3 letters, e.g., "JFK")
- `destination` (required): Destination IATA code (3 letters, e.g., "LAX")
- `departureDate` (required): Departure date in YYYY-MM-DD format
- `returnDate` (optional): Return date in YYYY-MM-DD format (for round-trip)
- `adults` (optional): Number of adults (default: 1)
- `nonStop` (optional): Boolean for non-stop flights only (default: false)

**Example Request:**
```bash
GET /api/flights/search?origin=JFK&destination=LAX&departureDate=2026-02-15&adults=1
```

**Response:**
```json
{
  "flights": [
    {
      "price": "450.00",
      "currency": "USD",
      "stops": 0,
      "duration_minutes": 360,
      "segments": [
        {
          "from": "JFK",
          "to": "LAX",
          "departure": "2026-02-15T08:00:00",
          "arrival": "2026-02-15T14:00:00",
          "carrier": "AA",
          "duration": "PT6H"
        }
      ]
    }
  ]
}
```

### Location Search
```
GET /api/locations/search
```

**Query Parameters:**
- `q` (required): Search keyword (minimum 2 characters)

**Example Request:**
```bash
GET /api/locations/search?q=new york
```

**Response:**
```json
{
  "locations": [
    {
      "iataCode": "JFK",
      "name": "John F Kennedy Intl",
      "cityName": "New York",
      "countryName": "United States"
    }
  ]
}
```

### Health Check
```
GET /api/health
```

**Response:**
```json
{
  "status": "ok"
}
```

## 🔧 Environment Variables

### Backend (`flight-search-backend/.env`)
```bash
AMADEUS_CLIENT_ID=your_amadeus_client_id
AMADEUS_CLIENT_SECRET=your_amadeus_client_secret
```

### Frontend (`flight-search-frontend/.env.local`)
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🧪 Development

### Running Tests
Currently, the project doesn't include automated tests. Consider adding:
- Backend: `pytest` for API endpoint testing
- Frontend: `jest` and `@testing-library/react` for component testing

### Code Quality
- **Backend**: Follow PEP 8 Python style guide
- **Frontend**: ESLint is configured for Next.js projects
- Run linter: `npm run lint` (in frontend directory)

### Building for Production

**Backend:**
```bash
cd flight-search-backend
docker build -t flight-search-backend .
```

**Frontend:**
```bash
cd flight-search-frontend
npm run build
npm start
```

## 🐛 Troubleshooting

### Backend Issues

**Issue**: `ModuleNotFoundError` or import errors
- **Solution**: Ensure virtual environment is activated and dependencies are installed

**Issue**: Amadeus API authentication fails
- **Solution**: Verify `.env` file exists with correct `AMADEUS_CLIENT_ID` and `AMADEUS_CLIENT_SECRET`

**Issue**: CORS errors
- **Solution**: Backend CORS is configured to allow all origins. For production, update `allow_origins` in `main.py`

### Frontend Issues

**Issue**: Cannot connect to backend API
- **Solution**: Verify `NEXT_PUBLIC_API_URL` is set correctly and backend is running on the specified port

**Issue**: Build errors
- **Solution**: Clear `.next` directory and `node_modules`, then reinstall: `rm -rf .next node_modules && npm install`

### Docker Issues

**Issue**: Port already in use
- **Solution**: Change ports in `docker-compose.yml` or stop the service using the port

**Issue**: Container fails to start
- **Solution**: Check logs with `docker-compose logs backend` or `docker-compose logs frontend`

## 📝 Notes

- The application uses Amadeus **Test API** by default. For production, update the API URLs in `amadeus.py`
- Flight search results are limited to 20 offers per query
- The frontend uses client-side filtering for price, stops, and airlines
- All dates should be in YYYY-MM-DD format

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Amadeus for Developers](https://developers.amadeus.com/) for flight data API
- [Next.js](https://nextjs.org/) for the frontend framework
- [FastAPI](https://fastapi.tiangolo.com/) for the backend framework
- [Shadcn UI](https://ui.shadcn.com/) for UI components

