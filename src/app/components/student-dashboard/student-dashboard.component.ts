import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CoursService } from 'src/app/services/cours.service';
import { ToastrService } from 'ngx-toastr';
import { ClasseService } from 'src/app/services/classe.service';
import { NoteService } from 'src/app/services/note.service';
import { UserService } from 'src/app/services/user.service';

interface Note {
  note: string;
  commentaires: string;
  mention: string;
  teacherId: string;
  studentId: string;
  courseIds: string;
}

interface NotesResponse {
  notes: Note[];
}

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.css'],
})
export class StudentDashboardComponent {
  phoneNumber: string = '';
  notes: any[] = [];
  students: any[] = [];
  searched: boolean = false;
  courseIds: any[] = [];
  teacherId: any[] = [];
  constructor(
    private http: HttpClient,
    private router: Router,
    private courService: CoursService,
    private noteService: NoteService,
    private toastr: ToastrService,
    private classeService: ClasseService,
    private userService: UserService
  ) {}

  fetchNotes() {
    if (!this.phoneNumber.trim()) {
      return;
    }

    const phoneRegex = /^\d+$/;
    if (!phoneRegex.test(this.phoneNumber)) {
      alert('Please enter a valid phone number (numbers only)');
      return;
    }

    // This is where we call our service - nothing changes here
    this.noteService.getNotesByPhoneNumber(this.phoneNumber.trim()).subscribe(
      (res) => {
        console.log('here respone from BE ', res.notes);

        this.notes = res.notes;
        this.searched = true;
      },
      (err) => {
        console.error('Error fetching notes:', err);
        this.notes = [];
        this.searched = true;
      }
    );
  }

  getAllNotes() {
    this.noteService.getAllNote().subscribe({
      next: (res: NotesResponse) => {
        this.notes = res.notes;
      },
      error: (error) => {
        console.error('Error fetching notes:', error);
        this.toastr.error('Error loading notes');
      },
    });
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
}
