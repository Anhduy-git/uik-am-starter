import {HttpTestingController, provideHttpClientTesting} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {ProductService} from './product.service';
import {Product} from './product';


describe('ProductService', () => {
  const BASE_URL = '/api/products';
  let service: ProductService;
  let httpTestingController: HttpTestingController;
  const mockProducts: Product[] = [
    {
      id: "1",
      name: "The Grinder #1",
      description:
        "The Grinder #1, designed to support daily tasks while exceeding all expectations. Featuring unique characteristics that make it easy to use, it also offers high efficiency and safety for the operator. Additionally, the Grinder #1 is easy to transport and maintain thanks to its access doors. It is the ideal tool for arborists, landscapers, foresters, and anyone needing to dispose of small to medium-sized branches and other wood debris.",
      brand: "Vermeer",
      warranty: "6 months",
      category: "Grinder",
      tags: ["Grinder", "Vermeer", "Green Range"],
      warning: "For this machine, we recommend the use of personal protective equipment.",
      offer: "Limited time offer",
      discount: "-10%",
      price: 16999,
      currency: "EUR",
      image: "/images/products/grinder1.jpg",
      specifications: [
        {
          label: "Hitch",
          value: "Ball, push brake."
        },
        {
          label: "Maximum branch diameter",
          value: "200mm"
        }
      ]
    },
    {
      id: "2",
      name: "Mini Excavator ZX17U-6",
      description:
        "Compact and powerful, the ZX17U-6 mini excavator is perfect for tight spaces and urban construction sites. Its advanced hydraulics and easy controls make it ideal for both professionals and beginners.",
      brand: "Hitachi",
      warranty: "1 year",
      category: "Excavator",
      tags: ["Excavator", "Hitachi", "Compact"],
      warning: "Operator must be trained and certified.",
      offer: "Special launch price",
      discount: null,
      price: 24999,
      currency: "EUR",
      image: "/images/products/excavator_zx17u6.jpg",
      specifications: [
        {
          label: "Hitch",
          value: "Standard hitch."
        },
        {
          label: "Maximum digging depth",
          value: "2200mm"
        }
      ]
    }
  ]

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
    })
    service = TestBed.inject(ProductService);
    httpTestingController = TestBed.inject(HttpTestingController);
  })

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should create the component', () => {
    expect(service).toBeTruthy();
  });

  it('should call GET /apî/products and return list of products', () => {
    service.list().subscribe((products) => {
      expect(products).toEqual(mockProducts);
      expect(products.length).toBe(2);
      expect(products[0].name).toBe('The Grinder #1');
    })

    const req = httpTestingController.expectOne(BASE_URL);
    expect(req.request.method).toBe('GET');

    req.flush(mockProducts);
  });

})
