import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JuradoLayout } from './jurado-layout';

describe('JuradoLayout', () => {
  let component: JuradoLayout;
  let fixture: ComponentFixture<JuradoLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JuradoLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JuradoLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
