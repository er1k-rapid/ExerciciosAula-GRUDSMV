// exercicio5.ts

interface PropsBotao {
  titulo: string;
  ativo?: boolean; // A interrogação indica que esta prop é opcional
}

// É feito a desestruturação e definido o valor padrão ativo = true
export function renderizarBotao({ titulo, ativo = true }: PropsBotao): string {
  return ativo ? `[ ${titulo} ]` : `( ${titulo} )`;
}

// Testando as variações
console.log(renderizarBotao({ titulo: "Bloquear Dispositivo" })); // Cai no valor padrão (true)
console.log(renderizarBotao({ titulo: "Salvar Limites", ativo: true }));
console.log(renderizarBotao({ titulo: "Desvincular Conta", ativo: false }));