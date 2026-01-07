const readline = require("readline")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

// Classe genérica do herói
class Heroi {
  constructor(nome, idade, classe) {
    this.nome = nome
    this.idade = idade
    this.classe = classe
  }

  atacar() {
    let ataque

    switch (this.classe) {
      case "mago":
        ataque = "magia"
        break
      case "guerreiro":
        ataque = "espada"
        break
      case "monge":
        ataque = "artes marciais"
        break
      case "ninja":
        ataque = "shuriken"
        break
      default:
        ataque = "ataque desconhecido"
    }

    console.log(`\no ${this.classe} atacou usando ${ataque}`)
  }
}

// Função que controla o ataque (FUNÇÃO exigida no desafio)
function menuAtaque(heroi) {
  console.log("\nAperte X para atacar")

  rl.question("> ", (tecla) => {

    if (tecla.toLowerCase() === "x") {
      heroi.atacar()

      // Pergunta se deseja atacar novamente
      rl.question("\nDeseja atacar novamente? (S/N): ", (resposta) => {

        if (resposta.toLowerCase() === "s") {
          menuAtaque(heroi) // Laço de repetição
        } else {
          console.log("\nJogo encerrado!")
          rl.close()
        }

      })

    } else {
      console.log("Comando inválido!")
      menuAtaque(heroi)
    }

  })
}

// Entrada de dados do herói
rl.question("Digite o nome do herói: ", (nome) => {
  rl.question("Digite a idade do herói: ", (idade) => {
    rl.question("Digite a classe (mago, guerreiro, monge ou ninja): ", (classe) => {

      const heroi = new Heroi(nome, idade, classe)
      menuAtaque(heroi)

    })
  })
})
