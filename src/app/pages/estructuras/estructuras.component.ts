import { Component } from '@angular/core';

@Component({
  selector: 'app-estructuras',
  templateUrl: './estructuras.component.html',
  styleUrls: ['./estructuras.component.scss']
})
export class EstructurasComponent {
  mostrar: boolean = true;
  opcionSeleccionada: string = 'Angular';

  activarMostrar() {
    this.mostrar = true;
  }
  desactivarMostrar() {
    this.mostrar = false;
  }
  getMostrar() {
    return this.mostrar;
  }
  seleccionarOpcion(opcion: string) {
    this.opcionSeleccionada = opcion;
  }
  getOpcionSeleccionada() {
    return this.opcionSeleccionada;
  }




}
