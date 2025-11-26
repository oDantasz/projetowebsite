import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-esqsenha',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './esqsenha.html',
  styleUrls: ['./esqsenha.css']
})
export class EsqSenhaComponent {

  email = '';

  constructor(private authService: AuthService) {}

  recoverPassword() {
    if (!this.email) {
      alert('Digite um e-mail válido!');
      return;
    }

    this.authService.sendResetLink(this.email);
    alert('Se o e-mail existir, enviamos um link de recuperação.');
  }
}
