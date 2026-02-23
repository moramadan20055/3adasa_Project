import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondCategory } from './second-category';

describe('SecondCategory', () => {
  let component: SecondCategory;
  let fixture: ComponentFixture<SecondCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
