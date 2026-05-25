import { unique, groupBy, sumBy } from './arrayUtils.js';

// --- Testando unique ---
console.log('--- unique ---');
console.log(unique([1, 2, 2, 3]));        // [1, 2, 3]
console.log(unique(['a', 'b', 'a']));     // ['a', 'b']

// --- Testando groupBy ---
console.log('\n--- groupBy ---');
const pessoas = [
  { nome: 'Alice', grupo: 'A' },
  { nome: 'Bob', grupo: 'B' },
  { nome: 'Carlos', grupo: 'A' }
];
console.log(groupBy(pessoas, 'grupo')); // { A: [{ nome: 'Alice', grupo: 'A' }, { nome: 'Carlos', grupo: 'A' }], B: [{ nome: 'Bob', grupo: 'B' }] }

const produtos = [
  { nome: 'Caneta', categoria: 'Escritório' },
  { nome: 'Caderno', categoria: 'Escritório' },
  { nome: 'Maçã', categoria: 'Fruta' }
];
console.log(groupBy(produtos, 'categoria')); // { Escritório: [{ nome: 'Caneta', categoria: 'Escritório' }, { nome: 'Caderno', categoria: 'Escritório' }], Fruta: [{ nome: 'Maçã', categoria: 'Fruta' }] }

// --- Testando sumBy ---
console.log('\n--- sumBy ---');
const vendas = [
  { item: 'Livro', valor: 30 },
  { item: 'Caneta', valor: 10 },
  { item: 'Caderno', valor: 20 }
];
console.log(sumBy(vendas, 'valor')); // 60

const despesas = [
  { descricao: 'Aluguel', valor: 1000 },
  { descricao: 'Água', valor: 150 },
  { descricao: 'Luz', valor: 200 }
];
console.log(sumBy(despesas, 'valor')); // 1350