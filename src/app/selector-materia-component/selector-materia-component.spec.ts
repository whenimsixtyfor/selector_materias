import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectorMateriaComponent } from './selector-materia-component';

describe('SelectorMateriaComponent', () => {
  let component: SelectorMateriaComponent;
  let fixture: ComponentFixture<SelectorMateriaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectorMateriaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectorMateriaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
