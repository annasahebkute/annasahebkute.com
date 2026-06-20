// src/app/components/sign-in/sign-in.component.ts

import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss']
})
export class SignInComponent implements OnInit {
  returnUrl: string = '/dashboard';  // Default to dashboard or change to '/admin/applications'

  constructor(
    public authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Capture the return URL from query params (set by AuthGuard)
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';

    // If already logged in, redirect immediately
    this.authService.user$.subscribe(user => {
      if (user) {
        this.router.navigateByUrl(this.returnUrl);
      }
    });
  }

  // Called from template button
  signIn(email: string, password: string): void {
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }

    this.authService.SignIn(email, password)
      .then(() => {
        // On success: redirect to the intended page
        this.router.navigateByUrl(this.returnUrl);
      })
      .catch(error => {
        console.error('Sign-in error:', error);
        let message = 'Login failed. Please try again.';
        
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
          message = 'Invalid email or password.';
        } else if (error.code === 'auth/too-many-requests') {
          message = 'Too many failed attempts. Please try again later.';
        }

        alert(message);
      });
  }
}