import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstudianteLayout } from './estudiante-layout';

describe('EstudianteLayout', () => {
  let component: EstudianteLayout;
  let fixture: ComponentFixture<EstudianteLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstudianteLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstudianteLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
