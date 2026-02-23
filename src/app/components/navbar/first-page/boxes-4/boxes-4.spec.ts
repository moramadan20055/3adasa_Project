import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Boxes4 } from './boxes-4';

describe('Boxes4', () => {
  let component: Boxes4;
  let fixture: ComponentFixture<Boxes4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Boxes4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Boxes4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
