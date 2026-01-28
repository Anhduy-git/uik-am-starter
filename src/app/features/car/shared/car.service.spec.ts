import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {CarService} from './car.service';
import {Car} from './car';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';


describe('CarService', () => {
  const BASE_URL = '/api/cars';
  let service: CarService;
  let httpTestingController: HttpTestingController;
  const mockCars: Car[] = [
    {
      id: '1',
      brand: 'BMW',
      engineType: 'Diesel',
      numberOfSeats: 5,
      productionDate: '2025-01-28'
    },
    {
      id: '2',
      brand: 'Toyota',
      engineType: 'Hybrid',
      numberOfSeats: 4,
      productionDate: '2025-01-15'
    }
  ]

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
    })
    service = TestBed.inject(CarService);
    httpTestingController = TestBed.inject(HttpTestingController);
  })

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should create the component', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET /apî/cars and return list of cars', () => {
    service.list().subscribe((cars) => {
      expect(cars).toEqual(mockCars);
      expect(cars.length).toBe(2);
      expect(cars[0].brand).toBe('BMW');
    })

    const req = httpTestingController.expectOne(BASE_URL);
    expect(req.request.method).toBe('GET');

    req.flush(mockCars);
  });

  it('should call GET /apî/cars/:id and return the car with that id', () => {
    const id = '1';
    service.get(id).subscribe((car) => {
      expect(car).toEqual(mockCars[0]);
      expect(car.id).toBe(id);
      expect(car.engineType).toBe('Diesel');
    })

    const req = httpTestingController.expectOne(`${BASE_URL}/${id}`);
    expect(req.request.method).toBe('GET');

    req.flush(mockCars[0]);
  });

})
