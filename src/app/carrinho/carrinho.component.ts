import { Component } from '@angular/core';
import { CommonModule, DecimalPipe, CurrencyPipe } from '@angular/common';
import { Carservice } from '../carrinho/carrinho.service';
import { Caritem } from '../carrinho/caritem.model';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [
    CommonModule,   // ngIf, ngFor
    DecimalPipe,
    CurrencyPipe 
  ],
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css']
})
export class CartPageComponent {

  cart: Caritem[] = [];

  constructor(private Carservice: Carservice) {}

  ngOnInit() {
    this.cart = this.Carservice.getCart();
  }

  remove(id: number) {
    this.Carservice.removeFromCart(id);
    this.cart = this.Carservice.getCart();
  }

  changeQty(id: number, qty: number) {
    if (qty < 1) qty = 1;
    this.Carservice.updateQuantity(id, qty);
  }

  get total() {
    return this.Carservice.getTotal();
  }

  finalize() {
    alert("Pedido finalizado com sucesso!");
  }
}
