import { ThisReceiver } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthGuard } from 'src/app/services/auth.service';
import { CoursService } from 'src/app/services/cours.service';
import { UserService } from 'src/app/services/user.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-cours',
  templateUrl: './cours.component.html',
  styleUrls: ['./cours.component.css'],
})
export class CoursComponent implements OnInit {
  cour: any = {};
  teachers: any[] = [];
  cours: any = [];
  userRole: string = '';
  constructor(
    private router: Router,
    private courservice: CoursService,
    private userService: UserService,
    private toastr: ToastrService,
    private authService: AuthGuard
  ) {}

  ngOnInit(): void {
    this.getAllCour();

    this.userRole = this.authService.getCurrentUserRole();
  }
  getAllCour() {
    this.courservice.getAllCour().subscribe((res) => {
      this.cours = res.cours;
    });
  }
  navigateTo(id: any) {
    this.router.navigate(['/edit-course/' + id]);
  }
  deleteCourse(id: any) {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.courservice.deleteCour(id).subscribe((res) => {
          this.getAllCour;
          Swal.fire({
            title: 'Deleted!',
            text: 'Your cour has been deleted.',
            icon: 'success',
          });
        });
      }
    });
  }
  // AllTeachar() {
  //   this.userService.getAllTeacher().subscribe((res) => {
  //     console.log('Teachers API Response:', res);
  //     this.teachers = res.allteachers;
  //     console.log('Teachers:', this.teachers);
  //   });
  // }
}
