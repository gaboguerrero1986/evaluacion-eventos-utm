import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocenteEventos } from './docente-eventos';

describe('DocenteEventos', () => {
  let component: DocenteEventos;
  let fixture: ComponentFixture<DocenteEventos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocenteEventos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocenteEventos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
