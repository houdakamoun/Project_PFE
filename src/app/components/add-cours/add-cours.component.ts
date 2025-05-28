import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CoursService } from 'src/app/services/cours.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-add-cours',
  templateUrl: './add-cours.component.html',
  styleUrls: ['./add-cours.component.css'],
})
export class AddCoursComponent implements OnInit {
  cour: any = {};
  teachers: any[] = [];
  cours: any = [];
  constructor(
    private router: Router,
    private courservice: CoursService,
    private userService: UserService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.AllTeachar();
  }
  addcours() {
    console.log(this.cour);

    this.courservice.addCour(this.cour).subscribe((res) => {
      this.router.navigate(['/cours']);
    });
  }
  AllTeachar() {
    this.userService.getAllTeacher().subscribe(
      (res) => {
        console.log('Teachers API Response:', res);
        this.teachers = res.allteachers;
        console.log('Teachers:', this.teachers);
      },
      (error) => {
        console.error('Error fetching teachers:', error);
        this.toastr.error('Error loading teachers');
      }
    );
  }
}
