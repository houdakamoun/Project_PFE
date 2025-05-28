import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent {
  signupForm: FormGroup;
  selectedRole: string = '';
  user: any = {};
  file: any;
  filePreview: any;

  constructor(
    private formBuilder: FormBuilder,
    private userservite: UserService,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.signupForm = this.formBuilder.group(
      {
        firstName: ['', [Validators.required, Validators.minLength(2)]],
        lastName: ['', [Validators.required, Validators.maxLength(50)]],
        tel: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
        email: ['', [Validators.required, Validators.email]],
        adresse: ['', Validators.required],
        password: [
          '',
          [
            Validators.required,
            Validators.pattern(/^(?=.*\d)(?=.*[A-Z])(?=.*\W).{8,}$/),
          ],
        ],
        cpassword: [''],
        role: ['', Validators.required],
        sepecialite: ['', Validators.required], // Teacher field
        cv: ['', Validators.required], // Student field
        tlfnstudent: ['', Validators.required], // Parent field
      },
      { validators: this.passwordMatchValidator }
    );
  }

  // Custom validator for password confirmation
  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('cpassword')?.value
      ? null
      : { mustMatch: true };
  }

  updateForm() {
    this.selectedRole = this.signupForm.get('role')?.value || '';
    this.signupForm.patchValue({
      cv: '',
      sepecialite: '',
      tlfnstudent: '',
    });
  }

  onfileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    console.log('here selected file', file);

    if (file) {
      // this.signupForm.patchValue({ file: file });
      this.file = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.filePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  signup() {
    console.log('here into signup', this.file);

    this.userservite.inscri(this.signupForm.value, this.file).subscribe(
      (res) => {
        if (res.message === '1') {
          this.toastr.error('Signup failed!', 'Email or Phone exists!');
        } else if (res.message === '0') {
          this.toastr.success('Signup successful!', 'Success');
          this.router.navigate(['/login']); // Redirect to login or another page
        }
      },
      (error) => {
        console.error('Error during signup', error);
        this.toastr.error('An error occurred. Please try again.', 'Error');
      }
    );
  }
}
