import { TestBed } from '@angular/core/testing';

import { SareesFilters } from './sarees-filters';

describe('SareesFilters', () => {
  let service: SareesFilters;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SareesFilters);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
