import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContenedorFichas } from './contenedor-fichas';

describe('ContenedorFichas', () => {
  let component: ContenedorFichas;
  let fixture: ComponentFixture<ContenedorFichas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContenedorFichas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContenedorFichas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
