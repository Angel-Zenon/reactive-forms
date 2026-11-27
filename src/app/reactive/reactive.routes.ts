import { Routes } from "@angular/router";
import { BasicPage } from "./pages/basic-page/basic-page";
import { DinamicPage } from "./pages/dinamic-page/dinamic-page";
import { SwitchesPage } from "./pages/switches-page/switches-page";


export const reactiveRoutes: Routes = [
    {
        path : '',
        children : [
            {
                path : 'basic', component  : BasicPage, title :'Basicos'
            },

            {   
                path : 'dinamic', component : DinamicPage, title :'Dinámicos'
            },
            {
                path : 'switch', component : SwitchesPage, title :'Switches'
            }
            ,
            {
                path : '**', redirectTo : 'basic'
            }
        ]
    }
]

export default reactiveRoutes;