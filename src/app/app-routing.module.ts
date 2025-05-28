import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import * as path from 'path';
import { HomeComponent } from './components/home/home.component';
import { BannerComponent } from './components/banner/banner.component';

import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';
import { AddCoursComponent } from './components/add-cours/add-cours.component';
import { CoursComponent } from './components/cours/cours.component';
import { EditCourseComponent } from './components/edit-course/edit-course.component';
import { SignupAdminComponent } from './components/signup-admin/signup-admin.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { EditUserComponent } from './components/edit-user/edit-user.component';
import { AuthGuard } from './services/auth.service';
import { UnautorizedComponent } from './components/unautorized/unautorized.component';
import { TeacherDashboardComponent } from './components/teacher-dashboard/teacher-dashboard.component';
import { ClasseService } from './services/classe.service';
import { ClassesComponent } from './components/classes/classes.component';
import { AddClasseComponent } from './components/add-classe/add-classe.component';
import { UsersComponent } from './components/users/users.component';
import { AssignedComponent } from './components/assigned/assigned.component';
import { EditClasseComponent } from './components/edit-classe/edit-classe.component';
import { StudentNoteComponent } from './components/student-note/student-note.component';
import { StudentDashboardComponent } from './components/student-dashboard/student-dashboard.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'banner', component: BannerComponent },
  { path: 'signup', component: SignupComponent },
  {
    path: 'signup-admin',
    component: SignupAdminComponent,
    canActivate: [AuthGuard],
    data: { role: 'Admin' },
  },
  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: 'Admin' },
  },
  {
    path: 'teacher-dashboard',
    component: TeacherDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin', 'Teacher'] },
  },
  { path: 'login', component: LoginComponent },
  {
    path: 'add-cours',
    component: AddCoursComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin', 'Teacher'] },
  },
  {
    path: 'add-classe',
    component: AddClasseComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin'] },
  },
  {
    path: 'cours',
    component: CoursComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin', 'Teacher', 'Student', 'Parent'] },
  },
  {
    path: 'classe',
    component: ClassesComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin', 'Teacher', 'Student', 'Parent'] },
  },

  {
    path: 'student_note/:classId/:studentId',
    component: StudentNoteComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin', 'Teacher', 'Student', 'Parent'] },
  },
  {
    path: 'student-dashboard/:classId/:studentId',
    component: StudentDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin', 'Teacher', 'Student', 'Parent'] },
  },
  {
    path: 'users',
    component: UsersComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin'] },
  },

  {
    path: 'edit-course/:id',
    component: EditCourseComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin', 'Teacher'] },
  },
  {
    path: 'edit_classe/:id',
    component: EditClasseComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin'] },
  },
  {
    path: 'assigned',
    component: AssignedComponent,
    canActivate: [AuthGuard],
    data: { role: ['Admin'] },
  },
  {
    path: 'editUser/:id',
    component: EditUserComponent,
    canActivate: [AuthGuard],
    data: { role: 'Admin' },
  },
  { path: 'unautorized', component: UnautorizedComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
