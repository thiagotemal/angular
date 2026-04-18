export interface GeneroLiterario {
  id: string;
  descricao: string;
  livros: Livro[];
}

export interface Livro {
  titulo: string;
  autoria: string;
  imagem: string;
  favorito: boolean;
  genero: GeneroLiterario;
}
