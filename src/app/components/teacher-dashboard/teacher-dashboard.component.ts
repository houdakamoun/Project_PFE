import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CoursService } from 'src/app/services/cours.service';
import { UserService } from 'src/app/services/user.service';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { HttpHeaders } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';

interface Course {
  _id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  teacherId: string;
}

interface CustomJwtPayload extends JwtPayload {
  user?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    tel: string;
    adresse: string;
    role: string;
    createdAt: string;
    updatedAt: string;
  };
}

@Component({
  selector: 'app-teacher-dashboard',
  templateUrl: './teacher-dashboard.component.html',
  styleUrls: ['./teacher-dashboard.component.css'],
})
export class TeacherDashboardComponent implements OnInit {
  courses: Course[] = [];
  isLoading: boolean = false;
  currentUser: {
    id: string;
    firstName: string;
    lastName: string;
    role: string;
  } | null = null;

  constructor(
    private coursService: CoursService,
    private userService: UserService,
    private toastr: ToastrService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadUserData();
  }

  loadUserData() {
    const token = localStorage.getItem('connectedUser')?.replace(/"/g, '');
    console.log('Token récupéré:', token);

    if (!token) {
      this.toastr.error('Aucun token trouvé. Veuillez vous reconnecter.');
      return;
    }

    try {
      const decoded = jwtDecode<CustomJwtPayload>(token);
      const teacherId = decoded?.user?._id;

      if (!teacherId) {
        this.toastr.error('Token invalide. Impossible de récupérer l’ID.');
        return;
      }

      const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
      this.loadTeacherCourses(teacherId, headers);
    } catch (error) {
      this.toastr.error('Erreur lors du décodage du token.');
      console.error('Erreur de décodage:', error);
    }
  }

  loadTeacherCourses(teacherId: string, headers: HttpHeaders): void {
    if (!teacherId) {
      this.toastr.error('Teacher ID is missing. Please login again.');
      return;
    }

    this.isLoading = true;
    this.coursService.getCoursesByTeacher(teacherId, headers).subscribe({
      next: (response) => {
        if (response && response.cours) {
          this.courses = response.cours;
        } else {
          this.courses = [];
          console.warn(
            'No courses found or unexpected response format:',
            response
          );
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.toastr.error('Failed to load courses. Please try again later.');
        console.error('Error loading courses:', error);
      },
    });
  }

  getCurrentUserFullName(): string {
    if (this.currentUser) {
      return `${this.currentUser.firstName} ${this.currentUser.lastName}`;
    }
    return '';
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('connectedUser');
  }
}
