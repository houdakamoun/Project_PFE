import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css'],
})
export class EditUserComponent implements OnInit {
  user: any = {};
  id: any;
  constructor(
    private activatedRouter: ActivatedRoute,
    private userService: UserService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.id = this.activatedRouter.snapshot.paramMap.get('id');
    this.getAllById();
  }

  getAllById() {
    this.userService.getAllById(this.id).subscribe((res) => {
      this.user = res.user;
    });
  }
  editUser() {
    this.userService.updateUser(this.user).subscribe((result) => {
      console.log(result.message);

      this.router.navigate(['/admin-dashboard']);
    });
  }
}
