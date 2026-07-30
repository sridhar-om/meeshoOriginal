import { TestBed } from '@angular/core/testing';

import { Productsmaster } from './productsmaster';

describe('Productsmaster', () => {
  let service: Productsmaster;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Productsmaster);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
