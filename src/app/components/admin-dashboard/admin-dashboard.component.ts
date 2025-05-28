import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ClasseService } from 'src/app/services/classe.service';
import { CoursService } from 'src/app/services/cours.service';
import { UserService } from 'src/app/services/user.service';

// interface User {
//   _id: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   adresse: string;
//   tel: string;
//   sepecialite: string;
//   cv: string;
//   role: string;
// }

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
})
export class AdminDashboardComponent implements OnInit {
  teachers: any[] = [];
  students: any[] = [];
  users: any[] = [];
  classes: any[] = [];
  cours: any = [];

  selectedTeacherId: string = '';
  selectedCourseId: string = '';
  constructor(
    private userService: UserService,
    private courservice: CoursService,
    private classeservice: ClasseService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.AllTeachar();
    this.allstudents();
    this.Alluser();
    this.getAllCour();
    this.getAllClass();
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

  allstudents() {
    this.userService.getAllstudent().subscribe(
      (res) => {
        console.log('Students API Response:', res);
        this.students = res.allstudents;
        console.log('Students:', this.students);
      },
      (error) => {
        console.error('Error fetching students:', error);
        this.toastr.error('Error loading students');
      }
    );
  }
  getAllClass() {
    this.classeservice.getAllClass().subscribe(
      (res) => {
        console.log('Classes API Response:', res);
        this.classes = res.classe;
        console.log('Classes Array:', this.classes);
      },
      (error) => {
        console.error('Error fetching classes:', error);
        this.toastr.error('Error loading classes');
      }
    );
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
  deleteUser(id: any) {
    this.userService.deleteUsers(id).subscribe((result) => {
      console.log(result.message);
      this.Alluser();
    });
  }
  navigateTo(id: any) {
    this.router.navigate(['/editUser/' + id]);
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

  getAllCour() {
    this.courservice.getAllCour().subscribe(
      (res) => {
        console.log('Courses API Response:', res);
        this.cours = res.cours;
        console.log('Courses:', this.cours);
      },
      (error) => {
        console.error('Error fetching courses:', error);
        this.toastr.error('Error loading courses');
      }
    );
  }
}
