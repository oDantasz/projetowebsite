import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],   // <- ROUTERMODULE AQUI
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  senha = '';

  constructor(private router: Router) {}

  onSubmit() {
    if (!this.email || !this.senha) {
      alert('Preencha todos os campos!');
      return;
    }

    if (this.email === 'teste@teste.com' && this.senha === '1234') {
      alert('Login realizado com sucesso!');
      this.router.navigate(['/vitrine']);
    } else {
      alert('Email ou senha inválidos!');
    }
  }
}
