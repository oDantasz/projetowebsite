import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { SearchService } from '../../search.service';

@Component({
  selector: 'app-vitrine',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './vitrine.html',
  styleUrls: ['./vitrine.css']
})
export class VitrineComponent implements OnInit, OnDestroy {

  produtos = [
    {
      id: 1,
      nome: 'Chapéu Panamá Clássico',
      preco: 149.90,
      imagem: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=60',
      descricao: 'Elegante e leve, o Panamá clássico combina com ocasiões casuais e sociais, oferecendo conforto e estilo.'
    },
    {
      id: 2,
      nome: 'Chapéu Fedora Preto',
      preco: 129.90,
      imagem: 'https://images.unsplash.com/photo-1602810318727-6e8b5d932c98?auto=format&fit=crop&w=400&q=60',
      descricao: 'Modelo sofisticado de aba média, ideal para compor looks modernos e marcantes.'
    },
    {
      id: 3,
      nome: 'Chapéu Cowboy Marrom',
      preco: 189.90,
      imagem: 'https://images.unsplash.com/photo-1582721692228-0a9c9a3e3d56?auto=format&fit=crop&w=400&q=60',
      descricao: 'O clássico modelo cowboy, resistente e estiloso, perfeito para quem ama autenticidade.'
    },
    {
      id: 4,
      nome: 'Chapéu Bucket Bege',
      preco: 79.90,
      imagem: 'https://www.sejaorion.com/cdn/shop/files/S4bfe525f8a284054b512fe2cb5621ce2h.webp?v=1706708263',
      descricao: 'Bucket leve e versátil para o dia a dia, perfeito para dias quentes.'
    },
    {
      id: 5,
      nome: 'Boina Vintage',
      preco: 89.90,
      imagem: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=400&q=60',
      descricao: 'Boina tradicional estilo europeu, perfeita para quem gosta de um visual retrô moderno.'
    },
    {
      id: 6,
      nome: 'Chapéu de Palha Praia',
      preco: 59.90,
      imagem: 'https://images.unsplash.com/photo-1520341280432-4749d4d7bcf9?auto=format&fit=crop&w=400&q=60',
      descricao: 'Feito especialmente para dias ensolarados, super leve e confortável.'
    },
    {
      id: 7,
      nome: 'Chapéu Fedora Cinza Premium',
      preco: 159.90,
      imagem: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=400&q=60',
      descricao: 'Fedora premium com acabamento refinado e tecido de alta qualidade.'
    },
    {
      id: 8,
      nome: 'Chapéu Cowboy Texano',
      preco: 199.90,
      imagem: 'https://images.unsplash.com/photo-1598554747430-36b0abf87e52?auto=format&fit=crop&w=400&q=60',
      descricao: 'Modelo texano clássico, ideal para estilo country original.'
    },
    {
      id: 9,
      nome: 'Boina Estilo Inglês',
      preco: 99.90,
      imagem: 'https://images.unsplash.com/photo-1516570161787-2fd917215a3d?auto=format&fit=crop&w=400&q=60',
      descricao: 'Boina inglesa com caimento perfeito para quem gosta de elegância discreta.'
    },
    {
      id: 10,
      nome: 'Panamá Preto Elegante',
      preco: 169.90,
      imagem: 'https://images.unsplash.com/photo-1520975698519-59da8a02c9ec?auto=format&fit=crop&w=400&q=60',
      descricao: 'Panamá sofisticado na cor preta, ideal para ocasiões formais.'
    },
    {
      id: 11,
      nome: 'Bucket Colorido Street',
      preco: 69.90,
      imagem: 'https://images.unsplash.com/photo-1618354691458-1c6cfe2871c1?auto=format&fit=crop&w=400&q=60',
      descricao: 'Modelo street fashion super estiloso para visuais ousados.'
    },
    {
      id: 12,
      nome: 'Chapéu Social Clássico',
      preco: 139.90,
      imagem: 'https://images.unsplash.com/photo-1508243529287-e21914733111?auto=format&fit=crop&w=400&q=60',
      descricao: 'Modelo social refinado, perfeito para eventos, festas e ocasiões elegantes.'
    },
    {
      id: 13,
      nome: 'Chapéu de Lã Invernal',
      preco: 119.90,
      imagem: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=400&q=60',
      descricao: 'Chapéu confortável e quente, ideal para dias frios.'
    },
    {
      id: 14,
      nome: 'Boina Marrom Vintage',
      preco: 89.90,
      imagem: 'https://images.unsplash.com/photo-1585247226801-bc95331097d9?auto=format&fit=crop&w=400&q=60',
      descricao: 'Boina clássica marrom com estilo retrô irresistível.'
    },
    {
      id: 15,
      nome: 'Panamá Premium Branco',
      preco: 179.90,
      imagem: 'https://images.unsplash.com/photo-1520975708799-364864cc15c6?auto=format&fit=crop&w=400&q=60',
      descricao: 'Panamá belíssimo em tom branco, leve e super elegante.'
    },
    {
      id: 16,
      nome: 'Chapéu Para Sol Unissex',
      preco: 49.90,
      imagem: 'https://images.unsplash.com/photo-1596462502278-27e67e37600d?auto=format&fit=crop&w=400&q=60',
      descricao: 'Modelo simples e funcional para proteção diária contra o sol.'
    },
    {
      id: 17,
      nome: 'Chapéu Cowboy Country',
      preco: 189.90,
      imagem: 'https://images.unsplash.com/photo-1553787498-e5707d6f4f70?auto=format&fit=crop&w=400&q=60',
      descricao: 'Cowboy estiloso para quem ama cultura country e looks marcantes.'
    },
    {
      id: 18,
      nome: 'Chapéu Fedora Azul Marinho',
      preco: 149.90,
      imagem: 'https://images.unsplash.com/photo-1516575334481-f85287c2c82c?auto=format&fit=crop&w=400&q=60',
      descricao: 'Fedora elegante em tom azul profundo, muito estiloso.'
    },
    {
      id: 19,
      nome: 'Bucket Preto Minimalista',
      preco: 59.90,
      imagem: 'https://images.unsplash.com/photo-1618354691008-dc5b924f8dcc?auto=format&fit=crop&w=400&q=60',
      descricao: 'Bucket básico e versátil, ideal para qualquer look.'
    },
    {
      id: 20,
      nome: 'Chapéu Trilby Bege',
      preco: 129.90,
      imagem: 'https://images.unsplash.com/photo-1516575334481-f85287c2c82c?auto=format&fit=crop&w=400&q=60',
      descricao: 'Clássico trilby com aba curta, leve e extremamente elegante.'
    }
  ];

  produtosFiltrados = [...this.produtos];

  /** 👇 ESTA É A PROPRIEDADE QUE ESTÁ FALTANDO */
  sub!: Subscription;

  constructor(private searchService: SearchService) {}

  ngOnInit() {
    this.sub = this.searchService.searchTerm.subscribe(texto => {
      this.filtrar(texto);
    });
  }

  ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
  }

  filtrar(busca: string) {
    const termo = busca.toLowerCase().trim();

    if (!termo) {
      this.produtosFiltrados = [...this.produtos];
      return;
    }

    this.produtosFiltrados = this.produtos.filter(p =>
      p.nome.toLowerCase().includes(termo)
    );
  }

  addToCart(p: any) {
    console.log("Adicionar ao carrinho:", p);
  }
}
