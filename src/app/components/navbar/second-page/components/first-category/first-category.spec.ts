import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstCategory } from './first-category';

describe('FirstCategory', () => {
  let component: FirstCategory;
  let fixture: ComponentFixture<FirstCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FirstCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FirstCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
