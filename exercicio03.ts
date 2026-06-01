// exercicio3.ts

interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

// Cria um tipo sem a propriedade "senha"
type UsuarioSemSenha = Omit<Usuario, "senha">;

// Cria um tipo onde todas as propriedades do Usuario viram opcionais (?)
type UsuarioAtualizacao = Partial<Usuario>;

export function exibirPerfil(u: UsuarioSemSenha): void {
  console.log(`\nPerfil do Responsável: ${u.nome} | Contato: ${u.email}`);
}

export function atualizarUsuario(id: number, dados: UsuarioAtualizacao): void {
  console.log(`Atualizando usuário ID ${id} com os seguintes dados:`, dados);
}

// Testando
const responsavel: UsuarioSemSenha = {
  id: 101,
  nome: "Carlos Silva",
  email: "carlos@email.com"
  // senha não é necessária aqui, pois estamos usando UsuarioSemSenha, ele vai dar erro se tentar incluir a senha 
};

exibirPerfil(responsavel);
atualizarUsuario(101, { nome: "Carlos Eduardo Silva" }); // Atualizando apenas o nome