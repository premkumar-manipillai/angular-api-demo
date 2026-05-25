import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { WeatherResponse } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiUrl = environment.weatherApiUrl;
  private apiKey = environment.weatherApiKey;

  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<WeatherResponse> {
    const params = new HttpParams()
      .set('key', this.apiKey)
      .set('q', city)
      .set('aqi', 'no');

    return this.http.get<WeatherResponse>(this.apiUrl, { params }).pipe(
      catchError(error => {
        console.error('Error fetching weather data:', error);
        return throwError(() => error);
      })
    );
  }
}
