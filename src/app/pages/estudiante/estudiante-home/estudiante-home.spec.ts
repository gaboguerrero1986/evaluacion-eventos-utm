import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstudianteHome } from './estudiante-home';

describe('EstudianteHome', () => {
  let component: EstudianteHome;
  let fixture: ComponentFixture<EstudianteHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstudianteHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstudianteHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
