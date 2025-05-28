import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode, JwtPayload } from 'jwt-decode';
// Étendre JwtPayload pour inclure la propriété 'user'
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
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  constructor(private router: Router) {}
  connectedUser: any = {};
  ngOnInit(): void {
    const userData = localStorage.getItem('connectedUser');
    if (userData) {
      this.connectedUser = JSON.parse(userData);
    }
  }
  islogged() {
    let token = localStorage.getItem('connectedUser');

    if (token) {
      const decoded = jwtDecode<CustomJwtPayload>(token);

      if (decoded.iat && decoded.exp && decoded.user) {
        // Conversion de 'iat' et 'exp' en date lisible
        // const iatDate = new Date(decoded.iat * 1000).toISOString();
        // const expDate = new Date(decoded.exp * 1000).toISOString();

        // console.log('Date iat (émis) :', iatDate);
        // console.log('Date exp (expiration) :', expDate);

        this.connectedUser = decoded.user;
      }
    }
    return !!token;
  }
  // In your component class
  isAdminMenuOpen = false;

  toggleAdminMenu() {
    this.isAdminMenuOpen = !this.isAdminMenuOpen;
  }

  // Optional: Close menu when clicking outside

  clickOutside(event: any) {
    const dropdownElement = document.querySelector('.custom-dropdown');
    if (dropdownElement && !dropdownElement.contains(event.target)) {
      this.isAdminMenuOpen = false;
    }
  }

  logOut() {
    localStorage.removeItem('connectedUser');
    this.router.navigate(['/']);
  }
}
