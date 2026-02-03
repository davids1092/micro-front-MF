import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppMaterialModule } from './shared/material-components';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppMaterialModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('micro-suite-host');
}
