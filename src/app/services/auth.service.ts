import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';
import { jwtDecode, JwtPayload } from 'jwt-decode';

interface CustomJwtPayload extends JwtPayload {
  user?: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    tel: string;
    adresse: string;
    role: string;
    createdAt: string;
    updatedAt: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    let token = localStorage.getItem('connectedUser');
    if (token) {
      const decoded = jwtDecode<CustomJwtPayload>(token);
      let userRole = decoded?.user?.role;
      let requiredRoles = route.data['role'];
      if (Array.isArray(requiredRoles)) {
        if (requiredRoles.includes(userRole)) {
          return true;
        }
      } else if (requiredRoles === userRole) {
        return true;
      }
      this.router.navigate(['/unautorized']);
      return false;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }

  // Add this new method to get the current user's role
  getCurrentUserRole(): string {
    let token = localStorage.getItem('connectedUser');
    if (token) {
      try {
        const decoded = jwtDecode<CustomJwtPayload>(token);
        return decoded?.user?.role || '';
      } catch (error) {
        console.error('Error decoding token:', error);
        return '';
      }
    }
    return '';
  }
}
