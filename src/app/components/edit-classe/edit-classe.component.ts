import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ClasseService } from 'src/app/services/classe.service';
import { CoursService } from 'src/app/services/cours.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-edit-classe',
  templateUrl: './edit-classe.component.html',
  styleUrls: ['./edit-classe.component.css'],
})
export class EditClasseComponent implements OnInit {
  classe: any = {
    name: '',
    subject: '',
    teacherId: '',
    studentIds: [],
    courIds: [],
  };
  id: any;
  cours: any = [];
  teachers: any[] = [];
  students: any[] = [];

  constructor(
    private activatedRouter: ActivatedRoute,
    private router: Router,
    private courservice: CoursService,
    private userService: UserService,
    private toastr: ToastrService,
    private classeservice: ClasseService
  ) {}

  ngOnInit(): void {
    this.id = this.activatedRouter.snapshot.paramMap.get('id');
    this.getClassById();
    this.getAllTeachers();
    this.getAllStudents();
    this.getAllCourses();
  }

  onStudentSelectionChange(studentId: string, event: any) {
    if (!this.classe.studentIds) {
      this.classe.studentIds = [];
    }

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

  onCoursSelectionChange(courId: string, event: any) {
    if (!this.classe.courIds) {
      this.classe.courIds = [];
    }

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
    console.log('Selected courses:', this.classe.courIds);
  }

  getClassById() {
    console.log('Fetching class with ID:', this.id);
    this.classeservice.getClassById(this.id).subscribe(
      (res) => {
        console.log('API Response:', res);
        this.classe = res.classe;

        // Ensure arrays exist to prevent errors
        if (!this.classe.studentIds) {
          this.classe.studentIds = [];
        }
        if (!this.classe.courIds) {
          this.classe.courIds = [];
        }

        console.log('Class data after assignment:', this.classe);
      },
      (error) => {
        console.error('Error fetching class:', error);
        this.toastr.error('Failed to load class details');
      }
    );
  }

  getAllTeachers() {
    this.userService.getAllTeacher().subscribe(
      (res) => {
        console.log('Teachers loaded:', res);
        this.teachers = res.allteachers || [];
      },
      (error) => {
        console.error('Error loading teachers:', error);
        this.toastr.error('Failed to load teachers');
      }
    );
  }

  getAllStudents() {
    this.userService.getAllstudent().subscribe(
      (res) => {
        console.log('Students loaded:', res);
        this.students = res.allstudents || [];
      },
      (error) => {
        console.error('Error loading students:', error);
        this.toastr.error('Failed to load students');
      }
    );
  }

  getAllCourses() {
    this.courservice.getAllCour().subscribe(
      (res) => {
        console.log('Courses loaded:', res);
        this.cours = res.cours || [];
      },
      (error) => {
        console.error('Error loading courses:', error);
        this.toastr.error('Failed to load courses');
      }
    );
  }

  editclass() {
    console.log('Submitting updated class:', this.classe);
    this.classeservice.updateclass(this.classe).subscribe(
      (result) => {
        console.log('Update response:', result);
        this.toastr.success('Class updated successfully');
        this.router.navigate(['/classe']);
      },
      (error) => {
        console.error('Error updating class:', error);
        this.toastr.error('Failed to update class');
      }
    );
  }
}
