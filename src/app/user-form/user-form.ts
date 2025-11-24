import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})
export class UserFormComponent {
  user = {
    fullName: '',
    email: ''
  };

  successMessage = '';
  errorMessage = '';
  isLoading = false;

  constructor(private userService: UserService) {}

  onSubmit(form: any) {
    if (form.valid) {
      this.isLoading = true;
      this.successMessage = '';
      this.errorMessage = '';

      this.userService.registerUser(this.user).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.successMessage = response.message;
          this.resetForm(form);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'An error occurred. Please try again.';
          console.error('Error:', error);
        }
      });
    }
  }

  resetForm(form: any) {
    form.resetForm();
    this.user = {
      fullName: '',
      email: ''
    };
  }
}
