import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  userId = '';
  password = '';
  role = 'General User';
  loading = false;
  error = '';
  returnUrl: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {
    if (this.authService.currentUserValue) {
      this.router.navigate(['/']);
    }
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
  }

  ngOnInit(): void {
  }

  onSubmit() {
    this.loading = true;
    this.error = '';

    // Auto-select return URL based on role if default
    if (this.returnUrl === '/dashboard' && this.role === 'Admin') {
      this.returnUrl = '/admin'; // Prefer admin panel for admin login
    }

    this.authService.login(this.userId, this.password, this.role)
      .pipe(first())
      .subscribe(
        data => {
          this.router.navigate([this.returnUrl]);
        },
        error => {
          this.error = 'Invalid credentials or role';
          this.loading = false;
        });
  }
}
