import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FichaTarea } from './ficha-tarea';

describe('FichaTarea', () => {
  let component: FichaTarea;
  let fixture: ComponentFixture<FichaTarea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FichaTarea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FichaTarea);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
