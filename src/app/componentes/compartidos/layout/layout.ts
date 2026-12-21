import { Component, ChangeDetectionStrategy, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { MenuLateral } from '../menu-lateral/menu-lateral';
import { Cabecera } from '../cabecera/cabecera';

/**
 * Estructura común de las pantallas con sesión: menú lateral + cabecera + contenido.
 * En celular y tablet (≤ 1024 px) el menú se oculta y se abre como panel desplegable
 * con el botón ☰ de la cabecera.
 */
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, MenuLateral, Cabecera],
  templateUrl: './layout.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './layout.css',
})
export class Layout {
  menuAbierto = signal(false);

  constructor() {
    // Al cambiar de pantalla, el menú desplegable se cierra solo
    inject(Router)
      .events.pipe(
        filter((evento) => evento instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.menuAbierto.set(false));
  }

  abrirMenu(): void {
    this.menuAbierto.set(true);
  }

  // También se cierra con la tecla Esc
  @HostListener('document:keydown.escape')
  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}
