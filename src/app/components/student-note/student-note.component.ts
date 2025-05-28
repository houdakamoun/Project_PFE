import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ClasseService } from 'src/app/services/classe.service';
import { CoursService } from 'src/app/services/cours.service';
import { NoteService } from 'src/app/services/note.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-student-note',
  templateUrl: './student-note.component.html',
  styleUrls: ['./student-note.component.css'],
})
export class StudentNoteComponent implements OnInit {
  teachers: any[] = [];
  classes: any[] = [];
  students: any[] = [];
  cours: any[] = [];

  // Selected entities
  selectedStudent: any = null;
  selectedTeacher: any = null;
  selectedCourse: any = null;

  // Define note object with proper types
  note = {
    note: null as number | null,
    commentaires: '',
    mention: '',
    teacherId: '',
    studentIds: '',
    courseIds: '',
  };

  constructor(
    private router: Router,
    private courService: CoursService,
    private userService: UserService,
    private toastr: ToastrService,
    private classeService: ClasseService,
    private noteService: NoteService
  ) {}

  ngOnInit(): void {
    this.getAllTeacher();
    this.getAllStudents();
    this.getAllCours();
  }

  getAllTeacher() {
    this.userService.getAllTeacher().subscribe(
      (res) => {
        this.teachers = res.allteachers;
      },
      (error) => {
        console.error('Error fetching teachers:', error);
        this.toastr.error('Error loading teachers');
      }
    );
  }

  getAllStudents() {
    this.userService.getAllstudent().subscribe(
      (res) => {
        this.students = res.allstudents;
      },
      (error) => {
        console.error('Error fetching students:', error);
        this.toastr.error('Error loading students');
      }
    );
  }

  getAllCours() {
    this.courService.getAllCour().subscribe(
      (res) => {
        this.cours = res.cours;
      },
      (error) => {
        console.error('Error fetching courses:', error);
        this.toastr.error('Error loading courses');
      }
    );
  }

  // When student is selected
  onStudentSelect() {
    if (!this.note.studentIds) {
      this.selectedStudent = null;
      return;
    }

    const student = this.students.find((s) => s._id === this.note.studentIds);
    if (student) {
      this.selectedStudent = student;
    }
  }

  // When teacher is selected
  onTeacherSelect() {
    if (!this.note.teacherId) {
      this.selectedTeacher = null;
      return;
    }

    const teacher = this.teachers.find((t) => t._id === this.note.teacherId);
    if (teacher) {
      this.selectedTeacher = teacher;
    }
  }

  // When course is selected
  onCourseSelect() {
    if (!this.note.courseIds) {
      this.selectedCourse = null;
      return;
    }

    const course = this.cours.find((c) => c._id === this.note.courseIds);
    if (course) {
      this.selectedCourse = course;
    }
  }

  addNote() {
    if (!this.validateNote()) {
      return;
    }

    console.log('here note', this.note);

    // Send the note object to the service
    this.noteService.addNote(this.note).subscribe(
      (res) => {
        this.toastr.success('Note added successfully!');

        // Reset form but keep selections
        this.note.note = null;
        this.note.commentaires = '';
        this.note.mention = '';
      },
      (error) => {
        console.error('Error adding note:', error);
        this.toastr.error('Failed to add note');
      }
    );
  }

  validateNote(): boolean {
    // Basic validation
    if (!this.note.teacherId) {
      this.toastr.error('Please select a teacher');
      return false;
    }
    if (!this.note.studentIds) {
      this.toastr.error('Please select a student');
      return false;
    }
    if (!this.note.courseIds) {
      this.toastr.error('Please select a course');
      return false;
    }
    if (!this.note.mention) {
      this.toastr.error('Please select a mention');
      return false;
    }
    if (this.note.note === null) {
      this.toastr.error('Please enter a note value');
      return false;
    }

    // Validate that note value matches the selected mention
    const noteValue = this.note.note;
    let isValid = true;

    switch (this.note.mention) {
      case 'faible':
        isValid = noteValue < 10;
        break;
      case 'passable':
        isValid = noteValue >= 10 && noteValue < 12;
        break;
      case 'assezBien':
        isValid = noteValue >= 12 && noteValue < 14;
        break;
      case 'bien':
        isValid = noteValue >= 14 && noteValue < 16;
        break;
      case 'tresBien':
        isValid = noteValue >= 16 && noteValue < 18;
        break;
      case 'excellent':
        isValid = noteValue >= 18;
        break;
    }

    if (!isValid) {
      this.toastr.error('The note value does not match the selected mention');
      return false;
    }

    return true;
  }

  resetForm() {
    this.note = {
      note: null,
      commentaires: '',
      mention: '',
      teacherId: '',
      studentIds: '',
      courseIds: '',
    };

    this.selectedStudent = null;
    this.selectedTeacher = null;
    this.selectedCourse = null;
  }
}
