import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JuradoEvaluaciones } from './jurado-evaluaciones';

describe('JuradoEvaluaciones', () => {
  let component: JuradoEvaluaciones;
  let fixture: ComponentFixture<JuradoEvaluaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuradoEvaluaciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JuradoEvaluaciones);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
