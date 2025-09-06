import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent {
  rutas = [
    { nombre: 'Inicio', path: '/home' },
    { nombre: 'Perfil', path: '/perfil' },
    { nombre: 'Estructuras', path: '/estructuras' },
    { nombre: 'Documentacion', path: '/documentacion' },
    { nombre: 'Usuarios', path: '/usuarios' },

  ];

}
