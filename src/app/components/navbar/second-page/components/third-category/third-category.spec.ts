import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThirdCategory } from './third-category';

describe('ThirdCategory', () => {
  let component: ThirdCategory;
  let fixture: ComponentFixture<ThirdCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThirdCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThirdCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
