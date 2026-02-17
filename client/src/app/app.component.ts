import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { User } from './models';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  currentUser: User | null = null;

  constructor(private router: Router, private authService: AuthService) {
    this.authService.currentUser$.subscribe(x => this.currentUser = x);
  }

  get isAdmin() {
    return this.currentUser && this.currentUser.role === 'Admin';
  }

  get isGeneralUser() {
    return this.currentUser && this.currentUser.role === 'General User';
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
