import { TestBed } from '@angular/core/testing';

import { Clientser } from './clientser';

describe('Clientser', () => {
  let service: Clientser;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Clientser);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
