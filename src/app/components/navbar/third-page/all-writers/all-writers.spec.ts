import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllWriters } from './all-writers';

describe('AllWriters', () => {
  let component: AllWriters;
  let fixture: ComponentFixture<AllWriters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllWriters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllWriters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
