import { Livro, GeneroLiterario } from "./src/app/componentes/livro/livro.interface";

const romance: GeneroLiterario = {
  id: '1',
  descricao: 'romance',
  livros: [],
};

const distopia: GeneroLiterario = {
  id: '2',
  descricao: 'distopia',
  livros: [],
};

const fantasia: GeneroLiterario = {
  id: '3',
  descricao: 'Fantasia',
  livros: []
};

const satira: GeneroLiterario = {
  id: '4',
  descricao: 'satira',
  livros: [],
};

export const livros: Livro[] = [
  {
    titulo: 'Dom Casmurro',
    autoria: 'Machado de Assis',
    imagem:
      'https://static.wikitide.net/terramediawiki/9/91/O_Senhor_dos_An%C3%A9is_-_A_Sociedade_do_Anel.jpg',
    favorito: false,
    genero: romance,
  },
  {
    titulo: ' Casmurro',
    autoria: 'Machado de Assis',
    imagem:
      'https://static.wikitide.net/terramediawiki/9/91/O_Senhor_dos_An%C3%A9is_-_A_Sociedade_do_Anel.jpg',
    favorito: false,
    genero: romance,
  },
  {
    titulo: '1984',
    autoria: 'George Orwell',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/George_Orwell_press_photo.jpg/250px-George_Orwell_press_photo.jpg',
    favorito: false,
    genero: distopia,
  },
  {
    titulo: 'O Senhor dos Anéis: A Sociedade do Anel',
    autoria: 'J.R.R. Tolkien',
    imagem:
      'https://static.wikitide.net/terramediawiki/9/91/O_Senhor_dos_An%C3%A9is_-_A_Sociedade_do_Anel.jpg',
    favorito: false,
    genero: distopia,
  },

  {
    titulo: 'Harry Potter e a Pedra Filosofal',
    autoria: 'J.K. Rowling',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/George_Orwell_press_photo.jpg/250px-George_Orwell_press_photo.jpg',
    favorito: false,
    genero: distopia,
  },
  {
    titulo: 'O Senhor dos Anéis: A Sociedade do Anel',
    autoria: 'J.R.R. Tolkien',
    imagem:
      'https://static.wikitide.net/terramediawiki/9/91/O_Senhor_dos_An%C3%A9is_-_A_Sociedade_do_Anel.jpg',
    favorito: false,
    genero: fantasia,
  },
  {
    titulo: 'Harry Potter e a Pedra Filosofal',
    autoria: 'J.K. Rowling',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/George_Orwell_press_photo.jpg/250px-George_Orwell_press_photo.jpg',
    favorito: false,
    genero: fantasia,
  },
  {
    titulo: 'A Revolução dos Bichos',
    autoria: 'George Orwell',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/George_Orwell_press_photo.jpg/250px-George_Orwell_press_photo.jpg',
    favorito: false,
    genero: satira,
  },
];
