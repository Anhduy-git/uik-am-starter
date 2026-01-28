import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Car} from './car';

@Injectable({
  providedIn: 'root',
})
export class CarService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/cars';

  list(): Observable<Car[]> {
    return this.http.get<Car[]>(this.baseUrl);
  }

  get(id: string) : Observable<Car>{
    return this.http.get<Car>(`${this.baseUrl}/${id}`);
  }

}
