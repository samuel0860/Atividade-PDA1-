const usuarios = [
  {
    nome: "Carlos",
    idade: 28,
    email: "carlos@exemplo.com",
    cidade: "São Paulo",
    interesses: ["Música", "Tecnologia", "Fotografia"],
  },
  {
    nome: "Beatriz",
    idade: 22,
    email: "beatriz@exemplo.com",
    cidade: "Rio de Janeiro",
    interesses: ["Viagens", "Leitura", "Cinema"],
  },
];

// Desafio 1: Destructuring do primeiro usuário

const { nome, cidade } = usuarios[0];

// Desafio 2: Novo array com spread operator
const usuariosDoNorte = [
  ...usuarios,
  {
    nome: "Ana",
    idade: 25,
    email: "ana@exemplo.com",
    cidade: "Manaus",
    interesses: ["Natureza", "Culinária"],
  },
];

// Objeto Beatriz atualizado

const beatrizAtualizada = {
  ...usuarios[1],
  email: "bia.dev@exemplo.com",
};

//Desafio 4: Função com destructuring no parâmetro

function mostrarInteresses({ nome, interesses }) {}

mostrarInteresses(usuarios[0]); // Carlos
mostrarInteresses(usuarios[1]); // Beatriz
