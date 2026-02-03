import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Home,
        children: [
            {
                path: 'remote',
                loadChildren: () => loadRemoteModule({
                    remoteEntry: 'http://localhost:4300/remoteEntry.js',
                    type: 'module',
                    exposedModule: './routes'
                }).then(m => m.routes)
            }
        ]
    },

];
