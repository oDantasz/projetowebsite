import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  sendResetLink(email: string) {
    console.log('Link de recuperação enviado para:', email);
  }
}
