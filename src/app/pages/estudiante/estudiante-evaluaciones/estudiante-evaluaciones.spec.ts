import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstudianteEvaluaciones } from './estudiante-evaluaciones';

describe('EstudianteEvaluaciones', () => {
  let component: EstudianteEvaluaciones;
  let fixture: ComponentFixture<EstudianteEvaluaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstudianteEvaluaciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstudianteEvaluaciones);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
