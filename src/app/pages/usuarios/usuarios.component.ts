import { Component, Input,Output, OnInit, EventEmitter } from '@angular/core';
import { UsuariosServiceService } from 'src/app/core/usuarios-service.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss']
})


export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  cargando: boolean = false;

  @Output() clickPost = new EventEmitter<any>();

  constructor(private usuariosService: UsuariosServiceService) {

  }

  obtenerUsuarios() {
    this.cargando = true;
    this.usuariosService.getUsuarios().subscribe(data =>{
      setTimeout(() => {
        this.usuarios = data as any[];
        this.cargando = false;
      }, 5000);
    });
  }
  ngOnInit(): void {
    this.obtenerUsuarios();
    // Initialization logic here
  }
}




