import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss']
})

export class PerfilComponent {

  nombre: any;
  email: any;
  telefono: any;
  direccion: any;
  fechaNacimiento: Date;

  constructor() {
    this.nombre = "Dylan Daza";
    this.email = "dylan.dazac@alumno.buap.mx";
    this.telefono = "+52 221 440 3318";
    this.direccion = "Puebla, México";
    this.fechaNacimiento = new Date(2004, 4, 17); // Month is 0-based: 4 = May
  }

}
