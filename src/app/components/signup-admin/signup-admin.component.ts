import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from 'src/app/services/user.service';
import { MustMatch } from 'src/app/shared/Cpwd';

@Component({
  selector: 'app-signup-admin',
  templateUrl: './signup-admin.component.html',
  styleUrls: ['./signup-admin.component.css'],
})
export class SignupAdminComponent implements OnInit {
  adminSignupForm!: FormGroup;
  user: any = {};

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    let role = window.location.pathname.includes('Admin');

    this.adminSignupForm = this.formBuilder.group(
      {
        firstName: ['', [Validators.required, Validators.minLength(3)]],
        lastName: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        tel: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
        adresse: ['', Validators.required],
        password: [
          '',
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/
            ),
          ],
        ],
        cpassword: [''],
        role: ['Admin'],
      },
      { validators: MustMatch('password', 'cpassword') }
    );
  }

  signupAdmin() {
    if (this.adminSignupForm.invalid) {
      this.toastr.error('Please fill all required fields properly.', 'Error');
      return;
    }

    const formData = this.adminSignupForm.value;

    this.userService.signupAdmin(formData).subscribe(
      (res) => {
        console.log('Backend response:', res); // Log the response for debugging

        if (res.message === 'success') {
          this.toastr.success('Admin signup successful!', 'Success');
          this.router.navigate(['/admin-dashboard']);
        } else {
          this.toastr.error('Signup failed. Please try again.', 'Error');
        }
      },
      (error) => {
        console.error('Error during signup', error);
        this.toastr.error('An error occurred. Please try again.', 'Error');
      }
    );
  }
}
