# Weather Finder App 🌤️

A beautiful, modern Angular application for getting real-time weather information using the Weather API.

## Features

- 🔍 Search weather by city name
- 🌡️ Display temperature in both Celsius and Fahrenheit
- 💨 Wind speed, direction, and gust information
- 💧 Humidity, precipitation, and cloud coverage details
- 👁️ Visibility and UV index
- 🎨 Beautiful Material UI design with smooth animations
- 📱 Fully responsive design
- ⚡ Real-time weather data

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Weather API key from [WeatherAPI.com](https://www.weatherapi.com/)

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure API Key**
   
   Open `src/environments/environment.ts` and replace `YOUR_API_KEY_HERE` with your actual Weather API key:
   
   ```typescript
   export const environment = {
     production: false,
     weatherApiUrl: 'https://api.weatherapi.com/v1/current.json',
     weatherApiKey: 'your-actual-api-key-here'
   };
   ```
   
   Also update `src/environments/environment.prod.ts` for production builds.

3. **Run the development server**
   ```bash
   npm start
   ```
   
   Navigate to `http://localhost:4200/` in your browser.

## Getting a Weather API Key

1. Go to [WeatherAPI.com](https://www.weatherapi.com/)
2. Sign up for a free account
3. Navigate to your dashboard
4. Copy your API key
5. Paste it in the environment files

## Environment Configuration

The app uses Angular environment files to configure the API URL and key:

- **Development**: `src/environments/environment.ts`
- **Production**: `src/environments/environment.prod.ts`

This allows you to use different API endpoints or keys for different environments.

## Build

Run `npm run build` to build the project. The build artifacts will be stored in the `dist/` directory.

For production build:
```bash
ng build --configuration production
```

## Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── weather.model.ts      # Weather data type definitions
│   ├── services/
│   │   └── weather.service.ts    # Weather API service
│   ├── app.component.ts          # Main component logic
│   ├── app.component.html        # Main component template
│   └── app.component.css         # Component styles
├── environments/
│   ├── environment.ts            # Development environment config
│   └── environment.prod.ts       # Production environment config
├── index.html                    # Main HTML file
├── main.ts                       # Application entry point
└── styles.css                    # Global styles
```

## Technologies Used

- **Angular 17** - Framework
- **Angular Material** - UI Component library
- **RxJS** - Reactive programming
- **TypeScript** - Programming language
- **Weather API** - Weather data provider

## Features in Detail

### Search Functionality
- Type a city name and press Enter or click Search
- Real-time loading indicator
- Error handling for invalid cities

### Weather Display
- Location information with coordinates
- Current temperature and "feels like" temperature
- Weather condition with icon
- Detailed metrics in an easy-to-read grid layout
- Day/Night indicator
- Precipitation chances

### Animations
- Smooth fade-in animations
- Staggered list animations
- Hover effects on cards
- Responsive transitions

## Troubleshooting

**Issue**: API requests failing
- **Solution**: Check that your API key is correctly configured in the environment files
- Verify you have an active internet connection
- Check the Weather API service status

**Issue**: Styles not loading
- **Solution**: Ensure Angular Material is properly installed
- Run `npm install` again
- Clear browser cache

---

**Note**: Remember to replace the placeholder API key with your actual key before running the application!
