import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Carservice } from '../carrinho/carrinho.service';

@Component({
  selector: 'app-detalhes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalhes.html',
  styleUrls: ['./detalhes.css']
})
export class DetalhesComponent {
  

  produto: any;

produtos = [
  {
    id: 1,
    nome: 'Chapéu Panamá Clássico',
    preco: 149.90,
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsEkvhnL7EyLcHu8VgpYJLzFXfqqahsJOBZA&s',
    descricao: 'Modelo tradicional confeccionado com palha premium, leve e confortável. Ideal para dias ensolarados e perfeito para quem busca elegância com casualidade.'
  },
  {
    id: 2,
    nome: 'Chapéu Fedora Preto',
    preco: 129.90,
    imagem: 'https://images.unsplash.com/photo-1602810318727-6e8b5d932c98?auto=format&fit=crop&w=300&q=60',
    descricao: 'Clássico Fedora em material sintético de alta qualidade. Versátil, moderno e ideal para compor looks urbanos e sofisticados.'
  },
  {
    id: 3,
    nome: 'Chapéu Cowboy Marrom',
    preco: 189.90,
    imagem: 'https://images.unsplash.com/photo-1582721692228-0a9c9a3e3d56?auto=format&fit=crop&w=300&q=60',
    descricao: 'Inspirado no estilo western, é resistente e estiloso. Perfeito para eventos country, montaria ou uso diário com personalidade.'
  },
  {
    id: 4,
    nome: 'Chapéu Bucket Bege',
    preco: 79.90,
    imagem: 'https://www.sejaorion.com/cdn/shop/files/S4bfe525f8a284054b512fe2cb5621ce2h.webp?v=1706708263',
    descricao: 'Modelo leve e confortável, ideal para proteção contra o sol. Ótima escolha para looks urbanos, casuais e descontraídos.'
  },
  {
    id: 5,
    nome: 'Chapéu Boina Vintage',
    preco: 89.90,
    imagem: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=300&q=60',
    descricao: 'Boina em estilo vintage com tecido elegante e acabamento refinado. Versátil e perfeita para compor looks clássicos.'
  },
  {
    id: 6,
    nome: 'Chapéu de Palha Praia',
    preco: 59.90,
    imagem: 'https://images.unsplash.com/photo-1520341280432-4749d4d7bcf9?auto=format&fit=crop&w=300&q=60',
    descricao: 'Feito com palha leve e resistente, oferece excelente ventilação e proteção solar. Ideal para praia e passeios ao ar livre.'
  },
  {
    id: 7,
    nome: 'Chapéu Fedora Cinza Premium',
    preco: 159.90,
    imagem: '',
    descricao: 'Fedora sofisticado em tom cinza, com acabamento premium. Combina elegância, conforto e modernidade.'
  },
  {
    id: 8,
    nome: 'Chapéu Cowboy Texano',
    preco: 199.90,
    imagem: '',
    descricao: 'Modelo texano clássico, robusto e estiloso. Ótimo para quem busca visual marcante e autêntico.'
  },
  {
    id: 9,
    nome: 'Boina Estilo Inglês',
    preco: 99.90,
    imagem: '',
    descricao: 'Boina tradicional inglesa, ideal para temperaturas mais frias. Elegante, confortável e atemporal.'
  },
  {
    id: 10,
    nome: 'Chapéu Panamá Preto Elegante',
    preco: 169.90,
    imagem: '',
    descricao: 'Variação moderna do Panamá tradicional, trazendo um visual sofisticado com acabamento em preto.'
  },
  {
    id: 11,
    nome: 'Bucket Colorido Street',
    preco: 69.90,
    imagem: '',
    descricao: 'Bucket estiloso e colorido, perfeito para compor visuais urbanos e casuais com personalidade.'
  },
  {
    id: 12,
    nome: 'Chapéu Social Clássico',
    preco: 139.90,
    imagem: '',
    descricao: 'Chapéu social elegante, ideal para eventos formais ou composições sofisticadas do dia a dia.'
  },
  {
    id: 13,
    nome: 'Chapéu de Lã Invernal',
    preco: 119.90,
    imagem: '',
    descricao: 'Confeccionado em lã macia, é ideal para o inverno. Oferece conforto térmico e muito estilo.'
  },
  {
    id: 14,
    nome: 'Boina Vintage Marrom',
    preco: 89.90,
    imagem: '',
    descricao: 'Boina vintage com acabamento confortável e textura suave. Perfeita para looks retrô e estilosos.'
  },
  {
    id: 15,
    nome: 'Panamá Premium Branco',
    preco: 179.90,
    imagem: '',
    descricao: 'Modelo premium com acabamento impecável. Leve e elegante, combina com ocasiões formais e casuais.'
  },
  {
    id: 16,
    nome: 'Chapéu Para Sol Unissex',
    preco: 49.90,
    imagem: '',
    descricao: 'Modelo prático, simples e confortável, ideal para proteção solar no uso diário.'
  },
  {
    id: 17,
    nome: 'Chapéu Cowboy Country',
    preco: 189.90,
    imagem: '',
    descricao: 'Cowboy clássico de alta resistência, ideal para quem aprecia estilo country autêntico e marcante.'
  },
  {
    id: 18,
    nome: 'Chapéu Fedora Azul Marinho',
    preco: 149.90,
    imagem: '',
    descricao: 'Fedora em azul marinho com design moderno e acabamento premium. Sofisticação na medida certa.'
  },
  {
    id: 19,
    nome: 'Bucket Simples Preto',
    preco: 59.90,
    imagem: '',
    descricao: 'Bucket preto básico, leve e versátil. Ideal para compor looks casuais com praticidade.'
  },
  {
    id: 20,
    nome: 'Chapéu Trilby Bege',
    preco: 129.90,
    imagem: '',
    descricao: 'Trilby bege com design compacto e elegante. Combina leveza e estilo para qualquer ocasião.'
  }
];

addToCart() {
  const item = {
    id: this.produto.id,
    name: this.produto.nome,
    price: this.produto.preco,
    image: this.produto.imagem,
    quantity: 1
  };

  this.cartService.addToCart(item);

  alert(`${this.produto.nome} foi adicionado ao carrinho!`);
}

  constructor(
  private route: ActivatedRoute,
  private cartService: Carservice
) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtos.find(p => p.id === id);
  }
}
