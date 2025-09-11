import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JuradoHome } from './jurado-home';

describe('JuradoHome', () => {
  let component: JuradoHome;
  let fixture: ComponentFixture<JuradoHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuradoHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JuradoHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
