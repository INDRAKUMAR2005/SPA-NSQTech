import { Component, OnInit } from '@angular/core';
import { AdminService } from '../services/admin.service';
import { User } from '../models';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.scss']
})
export class AdminPanelComponent implements OnInit {
  users: User[] = [];
  loading = false;
  delay = 0;

  // Form Model
  newUser: Partial<User> = { role: 'General User' };
  isEditing = false;

  constructor(private adminService: AdminService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.adminService.getUsers(this.delay).subscribe(users => {
      this.users = users;
      this.loading = false;
    });
  }

  onSubmit() {
    if (this.isEditing && this.newUser.id) {
      this.adminService.updateUser(this.newUser as User).subscribe(() => {
        this.loadUsers();
        this.resetForm();
      });
    } else {
      this.adminService.addUser(this.newUser as User).subscribe(() => {
        this.loadUsers();
        this.resetForm();
      });
    }
  }

  editUser(user: User) {
    this.newUser = { ...user };
    this.isEditing = true;
  }

  deleteUser(id: number) {
    if (confirm('Are you sure?')) {
      this.adminService.deleteUser(id).subscribe(() => {
        this.loadUsers();
      });
    }
  }

  resetForm() {
    this.newUser = { role: 'General User' };
    this.isEditing = false;
  }
}
