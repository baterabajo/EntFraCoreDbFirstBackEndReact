import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-my-tool-bar',
  imports: [MatToolbarModule, RouterLink, MatIconModule],
  templateUrl: './my-tool-bar.html',
  styleUrl: './my-tool-bar.scss',
})
export class MyToolBar {
  private authService = inject(AuthService);
  private router = inject(Router);

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
