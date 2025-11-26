import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastrar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cadastrar.html',
  styleUrls: ['./cadastrar.css']
})
export class Cadastrar {

  nome = "";
  email = "";
  senha = "";
  confirmarSenha = "";

  constructor(private router: Router) {}

  onSubmit() {
    if (!this.nome || !this.email || !this.senha || !this.confirmarSenha) {
      alert("Preencha todos os campos!");
      return;
    }

    if (this.senha !== this.confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }

    alert("Conta criada com sucesso!");

    // Redireciona para login
    this.router.navigate(['/login']);
  }
}
