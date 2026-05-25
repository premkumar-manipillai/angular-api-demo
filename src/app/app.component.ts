import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { trigger, style, animate, transition, query, stagger } from '@angular/animations';
import { WeatherService } from './services/weather.service';
import { WeatherResponse } from './models/weather.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateX(-20px)' }),
          stagger(100, [
            animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  city: string = 'Puducherry';
  weatherData: WeatherResponse | null = null;
  loading: boolean = false;
  error: string = '';

  weatherDetails: Array<{ label: string; value: string; icon: string }> = [];

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    // Load default city on initialization
    this.searchWeather();
  }

  searchWeather(): void {
    if (!this.city.trim()) {
      this.error = 'Please enter a city name';
      return;
    }

    this.loading = true;
    this.error = '';
    this.weatherData = null;

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;
        this.prepareWeatherDetails();
      },
      error: (err) => {
        this.error = 'Unable to fetch weather data. Please check the city name and try again.';
        this.loading = false;
      }
    });
  }

  prepareWeatherDetails(): void {
    if (!this.weatherData) return;

    const current = this.weatherData.current;
    
    this.weatherDetails = [
      { label: 'Temperature', value: `${current.temp_c}°C / ${current.temp_f}°F`, icon: 'thermostat' },
      { label: 'Feels Like', value: `${current.feelslike_c}°C / ${current.feelslike_f}°F`, icon: 'device_thermostat' },
      { label: 'Humidity', value: `${current.humidity}%`, icon: 'water_drop' },
      { label: 'Wind Speed', value: `${current.wind_kph} km/h`, icon: 'air' },
      { label: 'Wind Direction', value: current.wind_dir, icon: 'explore' },
      { label: 'Pressure', value: `${current.pressure_mb} mb`, icon: 'compress' },
      { label: 'Visibility', value: `${current.vis_km} km`, icon: 'visibility' },
      { label: 'UV Index', value: `${current.uv}`, icon: 'wb_sunny' },
      { label: 'Cloud Coverage', value: `${current.cloud}%`, icon: 'cloud' },
      { label: 'Precipitation', value: `${current.precip_mm} mm`, icon: 'water' }
    ];
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.searchWeather();
    }
  }
}
