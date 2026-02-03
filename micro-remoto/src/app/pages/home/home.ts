import { Component, inject } from '@angular/core';
import { AppMaterialModule } from '../../shared/material-components';
import { ClientThemeService, ThemeApplierService, ThemeMode, UserService, CLIENTS_MOCK } from 'shared-theme';

import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [AppMaterialModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private userService = inject(UserService);
  user: any;
  private sub!: Subscription;
  private route = inject(ActivatedRoute);
  idUser = null
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      console.log('clientId:', params['clientId']); // 'jrs'
      console.log('mode:', params['mode']);
      this.idUser = params['clientId']
      this.user = CLIENTS_MOCK.find(u => u.id === this.idUser)
      console.log('Cliente actualizado:', this.user);      // 'dark'
    });

    // en caso de q se necesite subscribirse y recibir la data directa del host al micrositio
    this.sub = this.userService.user$.subscribe(user => {

      // this.user = user;
      // console.log('Cliente actualizado:', this.user);
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

}
