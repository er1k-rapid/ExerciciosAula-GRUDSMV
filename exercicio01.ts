// exercicio1.ts

interface Livro {
  titulo: string;
  autor: string;
  ano: number;
  disponivel: boolean;
}

const biblioteca: Livro[] = [
  { titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", ano: 1954, disponivel: true },
  { titulo: "1984", autor: "George Orwell", ano: 1949, disponivel: false },
  { titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", ano: 1943, disponivel: true }
];

export function listarTitulosDisponiveis(livros: Livro[]): string[] {
  return livros
    .filter((livro) => livro.disponivel)
    .map((livro) => livro.titulo);
}

console.log(listarTitulosDisponiveis(biblioteca)); 
// Saída esperada: [ 'O Senhor dos Anéis', 'O Pequeno Príncipe' ]