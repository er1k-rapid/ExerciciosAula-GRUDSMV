// exercicio4.ts

// A função recebe um tipo genérico T e garante que o retorno será desse mesmo tipo
export function obterPrimeiro<T>(lista: T[]): T {
  return lista[0];
}

interface Produto {
  nome: string;
  preco: number;
}

// 1. Teste com strings
const palavras = ["Bloqueio", "Permissão", "Alerta"];
console.log(obterPrimeiro<string>(palavras)); // Bloqueio

// 2. Teste com numbers
const numeros = [10, 20, 30];
console.log(obterPrimeiro<number>(numeros)); // 10

// 3. Teste com tipo personalizado
const produtos: Produto[] = [
  { nome: "Tablet Infantil", preco: 599.99 },
  { nome: "Capa Protetora", preco: 45.00 }
];
console.log(obterPrimeiro<Produto>(produtos)); // { nome: 'Tablet Infantil', preco: 599.99 }