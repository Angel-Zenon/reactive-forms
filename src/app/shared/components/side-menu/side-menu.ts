import {  Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import reactiveRoutes from '../../../reactive/reactive.routes';
import authRoutes from '../../../auth/auth.routes';

interface MenuItem {
  title: string;
  route : string
}

const reactiteItems = reactiveRoutes[0].children ??  []; // obtenemos en un arreglo los hijos de la primera ruta de reactive.routes

@Component({
  selector: 'side-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu.html'
})
export class SideMenu {
  
  authMenu : MenuItem = {
    route : './auth',
    title : 'Registro'
  }
  
  countryMenu : MenuItem = {
    route : './country',
    title : 'Paises'
  }
  reactiveMenu = reactiteItems
  .filter( item => item.path != '**')
  .map( item => ( {
    title : item.title,
    route : `/reactive/${item.path}`
  } ) )

}
