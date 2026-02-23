import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HorTempelate } from './hor-tempelate';

describe('HorTempelate', () => {
  let component: HorTempelate;
  let fixture: ComponentFixture<HorTempelate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HorTempelate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HorTempelate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
