import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CoursService {
  CourUrl = 'http://localhost:3000/cours';
  constructor(private httpClient: HttpClient) {}

  addCour(data: any) {
    return this.httpClient.post<{ message: any }>(`${this.CourUrl}`, data);
  }
  getAllCour() {
    return this.httpClient.get<{ cours: any }>(this.CourUrl);
  }

  getById(id: string) {
    return this.httpClient.get<{ cour: any }>(`${this.CourUrl}/${id}`);
  }
  deleteCour(id: any) {
    return this.httpClient.delete<{ message: any }>(`${this.CourUrl}/${id}`);
  }
  updateCour(data: any) {
    return this.httpClient.put<{ message: any }>(this.CourUrl, data);
  }

  assignCourseToTeacher(assignmentData: {
    courseId: string;
    teacherId: string;
  }) {
    // Using the root URL instead of CourUrl that has '/cours' path
    return this.httpClient.post<any>(
      'http://localhost:3000/assign-course',
      assignmentData
    );
  }

  removeCourseAssignment(courseId: string) {
    return this.httpClient.post<any>(
      'http://localhost:3000/remove-course-assignment',
      { courseId }
    );
  }
  // In cours.service.ts
  getCoursesByTeacher(teacherId: string, headers: HttpHeaders) {
    return this.httpClient.get<{ cours: any[] }>(
      `${this.CourUrl}/teacher/${teacherId}`,
      { headers }
    );
  }
}
