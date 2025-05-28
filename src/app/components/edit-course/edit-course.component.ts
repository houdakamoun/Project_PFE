import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursService } from 'src/app/services/cours.service';

@Component({
  selector: 'app-edit-course',
  templateUrl: './edit-course.component.html',
  styleUrls: ['./edit-course.component.css'],
})
export class EditCourseComponent implements OnInit {
  cour: any = {
    title: '',
    description: '',
    price: '',
    duration: '',
    // Add any other fields your course object needs
  };
  id: any;

  constructor(
    private router: Router,
    private courservice: CoursService,
    private activatedRouter: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = this.activatedRouter.snapshot.paramMap.get('id');
    this.getbyid();
  }

  getbyid() {
    console.log('Fetching course with ID:', this.id);
    this.courservice.getById(this.id).subscribe(
      (res) => {
        console.log('API Response:', res);
        this.cour = res.cour;
        console.log('Course data after assignment:', this.cour);
      },
      (error) => {
        console.error('Error fetching course:', error);
      }
    );
  }

  editcours() {
    this.courservice.updateCour(this.cour).subscribe((result) => {
      console.log(result.message);

      this.router.navigate(['/cours']);
    });
  }
}
