import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllCategorise } from './all-categorise';

describe('AllCategorise', () => {
  let component: AllCategorise;
  let fixture: ComponentFixture<AllCategorise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllCategorise]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllCategorise);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
