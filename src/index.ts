// index.ts

import { unique, groupBy, sumBy } from './arrayUtils.js';

// --- Interfaces ---
interface Pessoa {
  nome: string;
  grupo: string;
}

interface Produto {
  nome: string;
  categoria: string;
}

interface ItemFinanceiro {
  nomeOuDescricao: string;
  valor: number;
}

// --- Testando unique ---
console.log('--- unique ---');
// O TS infere automaticamente que são number[] e string[]
console.log(unique([1, 2, 2, 3]));        
console.log(unique(['a', 'b', 'a']));     

// --- Testando groupBy ---
console.log('\n--- groupBy ---');
const pessoas: Pessoa[] = [
  { nome: 'Alice', grupo: 'A' },
  { nome: 'Bob', grupo: 'B' },
  { nome: 'Carlos', grupo: 'A' }
];

console.log(groupBy(pessoas, 'grupo')); // { A: [{ nome: 'Alice', grupo: 'A' }, { nome: 'Carlos', grupo: 'A' }], B: [{ nome: 'Bob', grupo: 'B' }] }

const produtos: Produto[] = [
  { nome: 'Caneta', categoria: 'Escritório' },
  { nome: 'Caderno', categoria: 'Escritório' },
  { nome: 'Maçã', categoria: 'Fruta' }
];
console.log(groupBy(produtos, 'categoria')); // { Escritório: [{ nome: 'Caneta', categoria: 'Escritório' }, { nome: 'Caderno', categoria: 'Escritório' }], Fruta: [{ nome: 'Maçã', categoria: 'Fruta' }] }

// --- Testando sumBy ---
console.log('\n--- sumBy ---');
const vendas: ItemFinanceiro[] = [
  { nomeOuDescricao: 'Livro', valor: 30 },
  { nomeOuDescricao: 'Caneta', valor: 10 },
  { nomeOuDescricao: 'Caderno', valor: 20 }
];
console.log(sumBy(vendas, 'valor')); // 60

const despesas: ItemFinanceiro[] = [
  { nomeOuDescricao: 'Aluguel', valor: 1000 },
  { nomeOuDescricao: 'Água', valor: 150 },
  { nomeOuDescricao: 'Luz', valor: 200 }
];
console.log(sumBy(despesas, 'valor')); // 1350