import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FifthCategory } from './fifth-category';

describe('FifthCategory', () => {
  let component: FifthCategory;
  let fixture: ComponentFixture<FifthCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FifthCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FifthCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
