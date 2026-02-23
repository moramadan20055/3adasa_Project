import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForthCategory } from './forth-category';

describe('ForthCategory', () => {
  let component: ForthCategory;
  let fixture: ComponentFixture<ForthCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForthCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForthCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
