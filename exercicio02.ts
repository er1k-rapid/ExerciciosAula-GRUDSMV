// exercicio2.ts

type Sucesso = { tipo: "sucesso"; dados: string[] };
type Erro = { tipo: "erro"; mensagem: string };

type Resultado = Sucesso | Erro;

export function exibirResultado(r: Resultado): void {
    // O TypeScript usa o tipo discriminado 'tipo' para determinar o tipo específico de 'r'
  if (r.tipo === "sucesso") {
    console.log("Dados carregados com sucesso:", r.dados);
  } else {
    // Se não é sucesso, o TS já deduz que 'r' só pode ser 'Erro'
    console.error("Falha na operação:", r.mensagem);
  }
}

// Testando
exibirResultado({ tipo: "sucesso", dados: ["Perfil 1", "Perfil 2"] });
exibirResultado({ tipo: "erro", mensagem: "Tempo de tela excedido." });