import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  constructor(
    private userService: UserService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.Alluser();
  }
  Alluser() {
    this.userService.getAllUser().subscribe(
      (res) => {
        console.log('Users API Response:', res);
        this.users = res.users;
        console.log('Users:', this.users);
      },
      (error) => {
        console.error('Error fetching users:', error);
        this.toastr.error('Error loading users');
      }
    );
  }
  toggleStatus(user: any) {
    const newStatus = user.status === 'active' ? 'inactive' : 'active';

    this.userService.changeStatue(user._id, newStatus).subscribe(
      () => {
        user.status = newStatus;
      },
      (error) => {
        console.error('Error updating status:', error);
      }
    );
  }
  deleteUser(id: any) {
    this.userService.deleteUsers(id).subscribe((result) => {
      console.log(result.message);
      this.Alluser();
    });
  }
  navigateTo(id: any) {
    this.router.navigate(['/editUser/' + id]);
  }
}
