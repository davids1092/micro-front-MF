
import { Component, inject } from '@angular/core';
import { AppMaterialModule } from '../../shared/material-components';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { ClientThemeService, ThemeApplierService, ThemeMode, UserService } from 'shared-theme';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
  standalone: true,
  imports: [AppMaterialModule, RouterOutlet, CommonModule],
})
export class Home {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  user: any;
  isDark = false; // Estado del toggle de modo

  constructor(
    private themeService: ClientThemeService,
    private themeApplier: ThemeApplierService,
    private clientService: UserService
  ) { }

  ngOnInit(): void {
    // Recuperar cliente y modo desde sessionStorage
    let client = sessionStorage.getItem('client') || 'jrs';
    const modeValue = sessionStorage.getItem('mode');
    const mode: ThemeMode = (modeValue === 'light' || modeValue === 'dark') ? modeValue : 'dark';
    this.isDark = mode === 'dark';
    this.applyTheme(client, mode);
  }

  /** Cambiar de cliente */
  changeClient(clientId: string) {
    const mode: ThemeMode = this.isDark ? 'dark' : 'light';
    this.applyTheme(clientId, mode);
  }

  /** Cambiar solo el modo del tema */
  toggleMode(isDark: boolean) {
    this.isDark = isDark;
    const clientId = this.user?.id || 'jrs';
    const mode: ThemeMode = isDark ? 'dark' : 'light';
    this.applyTheme(clientId, mode);
  }

  /** Aplica el tema y guarda datos en sessionStorage */
  private applyTheme(clientId: string, mode: ThemeMode) {
    this.user = this.themeService.getThemeByClientId(clientId, mode);
    if (this.user) {
      // this.clientService.setUser(this.user); en caso de q se necesite enviar l data directo de host a micrositio
      this.go(clientId, mode)

      this.themeApplier.applyTheme(this.user.theme[mode]);
    }
  }

  /** Navegar a remoto */
  go(client: string, mode: ThemeMode) {
    console.log('entre a go')
    this.router.navigate(['remote'], {
      relativeTo: this.route,
      queryParams: { clientId: client, mode: mode }
    });
  }
}
