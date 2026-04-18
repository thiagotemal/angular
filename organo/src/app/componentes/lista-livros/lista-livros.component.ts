import { Component, OnInit } from '@angular/core';
import { GeneroLiterario, Livro } from '../livro/livro.interface';
import { livros } from '../../../../mock-livros';
import { GeneroLiterarioComponent } from '../genero-literario/genero-literario.component';

@Component({
  selector: 'app-lista-livros',
  imports: [GeneroLiterarioComponent],
  templateUrl: './lista-livros.component.html',
  styleUrl: './lista-livros.component.css',
})
export class ListaLivrosComponent implements OnInit {
  livrosPorGenero: Map<string, Livro[]> = new Map();
  generos: GeneroLiterario[] = [];
  ngOnInit() {
    this.livrosPorGenero = new Map();

    livros.forEach((livro) => {
      const generoId = livro.genero.id;
      if (!this.livrosPorGenero.has(generoId)) {
        this.livrosPorGenero.set(generoId, []);
      }
      this.livrosPorGenero.get(generoId)?.push(livro);
    });

    this.generos = [
      {
        id: '1',
        descricao: 'romance',
        livros: this.livrosPorGenero.get('1') ?? [],
      },
      {
        id: '2',
        descricao: 'distopia',
        livros: this.livrosPorGenero.get('2') ?? [],
      },
      {
        id: '3',
        descricao: 'fantasia',
        livros: this.livrosPorGenero.get(' 3') ?? [],
      },
      {
        id: '4',
        descricao: 'sátira',
        livros: this.livrosPorGenero.get('4') ?? [],
      },
    ];

    console.log(this.livrosPorGenero);
  }
}
