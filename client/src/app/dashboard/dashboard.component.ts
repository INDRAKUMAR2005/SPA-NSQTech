import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';
import { User, UserRecord } from '../models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  records: UserRecord[] = [];
  loading = false;

  constructor(
    private authService: AuthService,
    private userService: UserService
  ) {
    this.currentUser = this.authService.currentUserValue;
  }

  ngOnInit(): void {
    if (this.currentUser) {
      this.loading = true;
      this.userService.getRecords(this.currentUser.id).subscribe(records => {
        this.records = records;
        this.loading = false;
      });
    }
  }
}
