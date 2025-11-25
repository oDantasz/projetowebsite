import { Injectable } from '@angular/core';
import { Caritem } from '../carrinho/caritem.model';

@Injectable({
  providedIn: 'root'
})
export class Carservice {

  private cart: Caritem[] = [];

  getCart() {
    return this.cart;
  }

  addToCart(product: Caritem) {
    const existing = this.cart.find(item => item.id === product.id);

    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  removeFromCart(id: number) {
    this.cart = this.cart.filter(item => item.id !== id);
  }

  updateQuantity(id: number, qty: number) {
    const item = this.cart.find(i => i.id === id);
    if (item) item.quantity = qty;
  }

  getTotal() {
    return this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}