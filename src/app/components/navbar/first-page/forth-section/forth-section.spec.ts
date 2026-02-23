import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForthSection } from './forth-section';

describe('ForthSection', () => {
  let component: ForthSection;
  let fixture: ComponentFixture<ForthSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForthSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForthSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
