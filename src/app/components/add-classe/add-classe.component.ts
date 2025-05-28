import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ClasseService } from 'src/app/services/classe.service';
import { CoursService } from 'src/app/services/cours.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-add-classe',
  templateUrl: './add-classe.component.html',
  styleUrls: ['./add-classe.component.css'],
})
export class AddClasseComponent implements OnInit {
  teachers: any[] = [];
  classes: any[] = [];
  students: any[] = [];
  cours: any[] = [];
  classe: any = {
    name: '',
    subject: '',
    teacherId: '',
    studentIds: [],
    courIds: [],
  };
  constructor(
    private router: Router,
    private courservice: CoursService,
    private userService: UserService,
    private toastr: ToastrService,
    private classeservice: ClasseService
  ) {}

  ngOnInit(): void {
    this.AllTeachar();
    this.allstudents();
    this.getAllCour();
  }
  onStudentSelectionChange(studentId: string, event: any) {
    if (event.target.checked) {
      // Add to the array if checked
      this.classe.studentIds.push(studentId);
    } else {
      // Remove from the array if unchecked
      const index = this.classe.studentIds.indexOf(studentId);
      if (index !== -1) {
        this.classe.studentIds.splice(index, 1);
      }
    }
    console.log('Selected students:', this.classe.studentIds);
  }
  addclasse() {
    this.classeservice.addClasse(this.classe).subscribe((res) => {
      this.router.navigate(['/classe']);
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
  onCoursSelectionChange(courId: string, event: any) {
    if (event.target.checked) {
      // Add to the array if checked
      this.classe.courIds.push(courId);
    } else {
      // Remove from the array if unchecked
      const index = this.classe.courIds.indexOf(courId);
      if (index !== -1) {
        this.classe.courIds.splice(index, 1);
      }
    }
    console.log('Selected students:', this.classe.courIds);
  }
}
