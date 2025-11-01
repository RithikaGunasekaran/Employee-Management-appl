import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Clientcomp } from './clientcomp';

describe('Clientcomp', () => {
  let component: Clientcomp;
  let fixture: ComponentFixture<Clientcomp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Clientcomp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Clientcomp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
