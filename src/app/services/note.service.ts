import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface Note {
  note: string;
  commentaires: string;
  mention: string;
  teacherId: string;
  studentId: string;
  courseIds: string;
}

export interface NotesResponse {
  notes: Note[];
}
@Injectable({
  providedIn: 'root',
})
export class NoteService {
  NoteUrl = 'http://localhost:3000/Note';
  PhoneNoteUrl = 'http://localhost:3000/api/notes/phone';

  constructor(private httpClient: HttpClient) {}

  addNote(data: any) {
    return this.httpClient.post<{ message: any }>(`${this.NoteUrl}`, data);
  }

  getStudentById() {}

  getNotesByStudentName(name: string) {
    return this.httpClient.get<{ notes: string[] }>(`${this.NoteUrl}/${name}`);
  }

  // In note.service.ts
  getNotesByPhoneNumber(phoneNumber: string) {
    return this.httpClient.get<NotesResponse>(`${this.NoteUrl}/${phoneNumber}`);
  }

  getAllNote() {
    return this.httpClient.get<{ notes: any }>(this.NoteUrl + '/all');
  }
}
