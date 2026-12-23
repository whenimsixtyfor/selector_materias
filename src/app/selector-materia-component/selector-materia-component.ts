import { ChangeDetectionStrategy, Component,computed,linkedSignal,signal } from '@angular/core';

export interface materia{
  nombre:string,
  creditos:number,
  comisiones: string[]
}
@Component({
  imports: [],
  selector: 'app-selector-materia-component',
  styleUrl: './selector-materia-component.css',
  templateUrl: './selector-materia-component.html',
  changeDetection:ChangeDetectionStrategy.OnPush
})

export class SelectorMateriaComponent {
 materia: materia[]= [
{
  nombre: 'progrmacion ii', 
  creditos: 12 , 
  comisiones: ['1w1', '1w2', '1w3'],
},
{nombre: 'base de datos',
  creditos: 14,
  comisiones:['1w2','2w2','2w3']} 
 ]
 


  materiaSeleccionada = signal<materia>(this.materia[0]);

  comisionSeleccionada = linkedSignal(() =>
    this.materiaSeleccionada().comisiones[0] ?? ''
  );
  inscriptas = signal<materia[]>([]);
  totalCreditos = computed(() =>
    this.inscriptas().reduce((total, materia) => total + materia.creditos, 0)
  );

  inscribir() {
 const seleccion= this.materiaSeleccionada();

 if(!seleccion) return;
 this.inscriptas.update(actuales=> [
  ...actuales,
  seleccion]
 );
  }
     
}