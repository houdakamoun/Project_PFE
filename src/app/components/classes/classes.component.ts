import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthGuard } from 'src/app/services/auth.service';
import { ClasseService } from 'src/app/services/classe.service';
import { CoursService } from 'src/app/services/cours.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-classes',
  templateUrl: './classes.component.html',
  styleUrls: ['./classes.component.css'],
})
export class ClassesComponent implements OnInit {
  teachers: any[] = [];
  classes: any[] = [];
  students: any[] = [];
  cours: any[] = [];
  classe: any = {};
  userRole: string = '';
  constructor(
    private router: Router,
    private courservice: CoursService,
    private userService: UserService,
    private toastr: ToastrService,
    private classeservice: ClasseService,
    private authService: AuthGuard
  ) {}

  ngOnInit(): void {
    this.getAllClass();
    this.getAllTeacherstudent();

    this.userRole = this.authService.getCurrentUserRole();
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
  getAllTeacherstudent() {
    this.classeservice.getAllclasswithTeacher().subscribe(
      (res) => {
        console.log(
          'Classes with populated teachers and students and cours:',
          res
        );
        this.classes = res.classes;
        // Add this line to see the structure of the first class
        if (this.classes.length > 0)
          console.log('First class structure:', this.classes[0]);
        console.log(' classes ', this.classes);
      },
      (error) => {
        console.error('Error fetching classes:', error);
        this.toastr.error('Error loading classes');
      }
    );
  }

  deleteclasse(id: any) {
    this.classeservice.deleteClasse(id).subscribe((result) => {
      console.log(result.message);
      this.getAllClass();
    });
  }
  navigateTo(id: any) {
    this.router.navigate(['/edit_classe/' + id]);
  }

  navigateToAddNotes(classId: string, studentId: string) {
    // Only teachers should be able to access this route
    if (this.userRole === 'Teacher') {
      this.router.navigate(['/student_note', classId, studentId]);
      // Changed from '/student-note' to '/student_note'
    }
  }

  navigateToViewNotes(classId: string, studentId: string) {
    // All roles can view notes
    this.router.navigate(['/student-dashboard', classId, studentId]);
  }
}
