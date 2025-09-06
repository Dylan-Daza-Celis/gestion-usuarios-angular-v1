import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { EstructurasComponent } from './estructuras/estructuras.component';
import { DocumentacionComponent } from './documentacion/documentacion.component';
import { PerfilComponent } from './perfil/perfil.component';
import { UsuariosComponent } from './usuarios/usuarios.component';


const routes: Routes = [

  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'estructuras',
    component: EstructurasComponent
  },
  {
    path: 'documentacion',
    component: DocumentacionComponent
  },
  {
    path: 'perfil',
    component: PerfilComponent
  },
  {
    path: 'usuarios',
    component: UsuariosComponent
  },
  {
    path: '**',
    component: HomeComponent
  },

];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
