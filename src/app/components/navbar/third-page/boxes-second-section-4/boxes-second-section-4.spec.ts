import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoxesSecondSection4 } from './boxes-second-section-4';

describe('BoxesSecondSection4', () => {
  let component: BoxesSecondSection4;
  let fixture: ComponentFixture<BoxesSecondSection4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoxesSecondSection4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BoxesSecondSection4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
