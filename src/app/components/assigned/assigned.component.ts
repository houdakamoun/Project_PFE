import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CoursService } from 'src/app/services/cours.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-assigned',
  templateUrl: './assigned.component.html',
  styleUrls: ['./assigned.component.css'],
})
export class AssignedComponent implements OnInit {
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
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.getAllCour();
    this.AllTeachar();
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

  // Add this to your AdminDashboardComponent class
  assignCourse() {
    if (!this.selectedCourseId || !this.selectedTeacherId) {
      this.toastr.warning('Please select both a course and a teacher');
      return;
    }

    const assignmentData = {
      courseId: this.selectedCourseId,
      teacherId: this.selectedTeacherId,
    };

    this.courservice.assignCourseToTeacher(assignmentData).subscribe(
      (res: any) => {
        this.toastr.success('Course assigned successfully');
        // Reset selections
        this.selectedCourseId = '';
        this.selectedTeacherId = '';
        // Refresh course data
        this.getAllCour();
      },
      (error) => {
        console.error('Error assigning course:', error);
        this.toastr.error('Failed to assign course');
      }
    );
  }

  removeCourseAssignment(courseId: string) {
    this.courservice.removeCourseAssignment(courseId).subscribe(
      (res: any) => {
        this.toastr.success('Course assignment removed');
        this.getAllCour();
      },
      (error) => {
        console.error('Error removing course assignment:', error);
        this.toastr.error('Failed to remove course assignment');
      }
    );
  }
}
