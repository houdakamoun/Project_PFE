import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  userUrl = 'http://localhost:3000/user';
  constructor(private httpClient: HttpClient) {}
  inscri(user: any, file: File) {
    const formData = new FormData();
    if (user.role === 'Teacher') {
      formData.append('cv', file);
      formData.append('sepecialite', user.sepecialite);
    } else if (user.role === 'Student') {
      formData.append('image', file);

      console.log(formData.get('image'));
    } else if (user.role === 'Parent') {
      formData.append('tlfnstudent', user.tlfnstudent);
    }

    formData.append('firstName', user.firstName);
    formData.append('lastName', user.lastName);
    formData.append('email', user.email);
    formData.append('adresse', user.adresse);
    formData.append('tel', user.tel);
    formData.append('password', user.password);
    formData.append('role', user.role);
    console.log(user);

    return this.httpClient.post<{ message: any }>(
      this.userUrl + '/signup',
      formData
    );
  }

  getAllById(id: any) {
    return this.httpClient.get<{ user: any }>(`${this.userUrl}/${id}`);
  }
  login(user: any) {
    return this.httpClient.post<{ message: any; user: any }>(
      this.userUrl + '/login',
      user
    );
  }
  signupAdmin(formData: any) {
    return this.httpClient.post<any>(this.userUrl + '/signup-admin', formData);
  }
  getAllTeacher() {
    return this.httpClient.get<{ allteachers: any }>(
      this.userUrl + '/teachers'
    );
  }
  getTeacherBYId(id: any) {
    return this.httpClient.get<{ teacher: any }>(
      `${this.userUrl}/teachers${id}`
    );
  }
  getAllstudent() {
    return this.httpClient.get<{ allstudents: any }>(
      this.userUrl + '/students'
    );
  }

  getAllUser() {
    return this.httpClient.get<{ users: any }>(this.userUrl + '/all');
  }
  deleteUsers(id: any) {
    console.log('Service URL:', `${this.userUrl}/${id}`); // Add this line
    return this.httpClient.delete<{ message: any }>(`${this.userUrl}/${id}`);
  }
  updateUser(data: any) {
    return this.httpClient.put<{ message: any }>(this.userUrl, data);
  }
  getAllbyId(id: any) {
    return this.httpClient.get<{ user: any }>(`${this.userUrl}/${id}`);
  }
  changeStatue(id: string, newStatus: string) {
    return this.httpClient.put(`${this.userUrl}/status/${id}`, {
      status: newStatus,
    });
  }
}
