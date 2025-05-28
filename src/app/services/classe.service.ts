import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ClasseService {
  ClasseUrl = 'http://localhost:3000/classe';
  constructor(private httpClient: HttpClient) {}

  addClasse(data: any) {
    return this.httpClient.post<{ message: any }>(`${this.ClasseUrl}`, data);
  }
  getAllClass() {
    return this.httpClient.get<{ classe: any }>(this.ClasseUrl);
  }
  getAllTeacher() {
    return this.httpClient.get<{ classe: any }>(this.ClasseUrl);
  }
  getById(id: any) {
    return this.httpClient.get<{ class: any }>(`${this.ClasseUrl}/${id}`);
  }
  deleteclass(id: any) {
    return this.httpClient.delete<{ message: any }>(`${this.ClasseUrl}/${id}`);
  }
  updateclass(data: any) {
    return this.httpClient.put<{ message: any }>(this.ClasseUrl, data);
  }
  getAllclasswithTeacher() {
    return this.httpClient.get<{ classes: any }>(
      `${this.ClasseUrl}_with_populate` // Calling the API to get populated classes
    );
  }
  deleteClasse(id: any) {
    console.log('Service URL:', `${this.ClasseUrl}/${id}`); // Add this line
    return this.httpClient.delete<{ message: any }>(`${this.ClasseUrl}/${id}`);
  }
  updateUser(data: any) {
    return this.httpClient.put<{ message: any }>(this.ClasseUrl, data);
  }
  getClassById(id: string) {
    return this.httpClient.get<{ classe: any }>(`${this.ClasseUrl}/${id}`);
  }
}
