import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerTemplate } from './ver-template';

describe('VerTemplate', () => {
  let component: VerTemplate;
  let fixture: ComponentFixture<VerTemplate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerTemplate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerTemplate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
