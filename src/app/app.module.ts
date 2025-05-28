import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { FirstComponent } from './components/first/first.component';
import { CategoryComponent } from './components/category/category.component';
import { InstractionComponent } from './components/instraction/instraction.component';
import { BannerComponent } from './components/banner/banner.component';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';
import { AddCoursComponent } from './components/add-cours/add-cours.component';
import { CoursComponent } from './components/cours/cours.component';
import { EditCourseComponent } from './components/edit-course/edit-course.component';
import { SignupAdminComponent } from './components/signup-admin/signup-admin.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { EditUserComponent } from './components/edit-user/edit-user.component';
import { UnautorizedComponent } from './components/unautorized/unautorized.component';
import { TeacherDashboardComponent } from './components/teacher-dashboard/teacher-dashboard.component';
import { ClassesComponent } from './components/classes/classes.component';
import { AddClasseComponent } from './components/add-classe/add-classe.component';
import { UsersComponent } from './components/users/users.component';
import { AssignedComponent } from './components/assigned/assigned.component';
import { EditClasseComponent } from './components/edit-classe/edit-classe.component';
import { StudentNoteComponent } from './components/student-note/student-note.component';
import { StudentDashboardComponent } from './components/student-dashboard/student-dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    FirstComponent,
    CategoryComponent,
    InstractionComponent,
    BannerComponent,

    SignupComponent,
    LoginComponent,
    AddCoursComponent,
    CoursComponent,
    EditCourseComponent,
    SignupAdminComponent,
    AdminDashboardComponent,
    EditUserComponent,
    UnautorizedComponent,
    TeacherDashboardComponent,
    ClassesComponent,
    AddClasseComponent,
    UsersComponent,
    AssignedComponent,
    EditClasseComponent,
    StudentNoteComponent,
    StudentDashboardComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
    BrowserAnimationsModule, // required animations module
    ToastrModule.forRoot(), // ToastrModule added
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
