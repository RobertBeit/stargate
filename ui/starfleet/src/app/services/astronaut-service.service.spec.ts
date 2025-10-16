import { TestBed } from '@angular/core/testing';

import { AstronautServiceService } from './astronaut-service.service';

describe('AstronautServiceService', () => {
  let service: AstronautServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AstronautServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
