import { stateAt } from "@/lib/recording/engine"
import { lessonScript } from "@/lib/seed/script"

import { projetoTarefasEstrutura } from "./projeto-tarefas-estrutura"

/** A aula começa exatamente de onde a anterior terminou. */
const inicio = stateAt(projetoTarefasEstrutura, projetoTarefasEstrutura.duration).files

const s = lessonScript({ ...inicio }, "index.html")

s.run()
s.say("Nosso app está bonito, mas ainda não faz nada. Nesta aula escrevemos a lógica em JavaScript.")

s.sayWhile("Primeiro, crio o arquivo script.js e ligo ele no HTML, logo antes do </body>.", () => {
  s.create("script.js", "// Lógica da lista de tarefas\n")
  s.type("index.html", "  <script src=\"script.js\"></script>\n", { at: { before: "</body>" } })
})
s.sayWhile("As tarefas de exemplo podem sair: agora quem cria os itens é o JavaScript.", () => {
  s.remove("index.html", "\n      <li>Estudar Flexbox</li>\n      <li class=\"concluida\">Tomar um café</li>")
})

s.sayWhile("No script, guardo os três elementos que vamos usar: o formulário, o campo e a lista.", () => {
  s.type(
    "script.js",
    "\nconst formulario = document.querySelector(\"#formulario\")\nconst campo = document.querySelector(\"#campo\")\nconst lista = document.querySelector(\"#lista\")\n",
  )
})
s.say("Formulários disparam o evento submit, tanto no clique do botão quanto ao apertar Enter no campo.")
s.sayWhile("Por padrão, enviar um formulário recarrega a página. O preventDefault cancela esse comportamento.", () => {
  s.type(
    "script.js",
    "\nformulario.addEventListener(\"submit\", (evento) => {\n  evento.preventDefault()\n  console.log(campo.value)\n})\n",
  )
})
s.run()
s.say("Digite algo no campo e aperte Enter: o texto aparece no console e a página não recarrega.")

s.say("Agora, em vez de só mostrar no console, vamos criar um item na lista.")
s.sayWhile("document.createElement cria um elemento novo, ainda fora da página. Depois o appendChild coloca ele dentro da lista.", () => {
  s.replace(
    "script.js",
    "  console.log(campo.value)\n",
    "\n  const item = document.createElement(\"li\")\n  item.textContent = campo.value\n  lista.appendChild(item)\n",
  )
})
s.run()
s.say("Funciona! Mas repare que o texto continua no campo depois de adicionar. Isso atrapalha quem vai digitar a próxima tarefa.")

s.challenge({
  title: "Limpe o campo",
  description:
    "Depois de adicionar a tarefa, deixe o campo vazio (atribuindo \"\" ao campo.value) e devolva o foco a ele com campo.focus(), para a pessoa já digitar a próxima.",
  hint: "Dentro do submit, depois do appendChild: campo.value = \"\" e campo.focus().",
  checks: [
    {
      kind: "regex",
      file: "script.js",
      pattern: "\\.value\\s*=\\s*(\"\"|''|``)",
      message: "O campo é esvaziado depois de adicionar",
    },
    { kind: "regex", file: "script.js", pattern: "\\.focus\\(\\s*\\)", message: "O campo recebe o foco de novo" },
  ],
})

s.say("Minha solução:")
s.type("script.js", "\n  campo.value = \"\"\n  campo.focus()\n", { at: { after: "lista.appendChild(item)\n" } })
s.run()

s.say("Falta marcar uma tarefa como concluída. Já temos a classe concluida no CSS, só precisamos ligá-la e desligá-la.")
s.sayWhile("Cada item novo ganha o próprio evento de clique. classList.toggle adiciona a classe se ela não existe, e remove se existe.", () => {
  s.type(
    "script.js",
    "  item.addEventListener(\"click\", () => {\n    item.classList.toggle(\"concluida\")\n  })\n",
    { at: { after: "item.textContent = campo.value\n" } },
  )
})
s.run()
s.say("Adicione algumas tarefas e clique nelas. Elas ficam riscadas, e um novo clique desfaz.")

s.say("Para fechar, um contador de tarefas pendentes embaixo da lista.")
s.sayWhile("No HTML, um parágrafo para mostrar a contagem.", () => {
  s.type("index.html", "\n    <p id=\"pendentes\" class=\"resumo\"></p>", { at: { after: "</ul>" } })
})
s.type("script.js", "const contador = document.querySelector(\"#pendentes\")\n", { at: { after: "querySelector(\"#lista\")\n" } })
s.sayWhile("A função conta os itens que não têm a classe concluida, usando o seletor :not().", () => {
  s.type(
    "script.js",
    "\nfunction atualizarContador() {\n  const pendentes = lista.querySelectorAll(\"li:not(.concluida)\").length\n  contador.textContent = `${pendentes} tarefa(s) pendente(s)`\n}\n",
  )
})
s.sayWhile("E chamo a função sempre que uma tarefa nova é adicionada.", () => {
  s.type("script.js", "  atualizarContador()\n", { at: { after: "campo.focus()\n" } })
})
s.run()
s.say("Adicione uma tarefa e o contador aparece. Mas ainda há dois problemas. Consegue achá-los?")

s.challenge({
  title: "Contador sempre certo",
  description:
    "1) Ao clicar em uma tarefa, o contador não muda: chame atualizarContador() logo depois do classList.toggle. 2) Ao abrir a página, o contador fica vazio: chame atualizarContador() também na última linha do arquivo.",
  hint: "São duas chamadas de atualizarContador(): uma dentro do clique do item, logo após o toggle, e outra no final do script.js.",
  checks: [
    {
      kind: "regex",
      file: "script.js",
      pattern: "classList\\.toggle\\(\\s*[\"'`]concluida[\"'`]\\s*\\)\\s*;?\\s*atualizarContador\\(\\s*\\)",
      message: "O contador é atualizado ao concluir uma tarefa",
    },
    {
      kind: "regex",
      file: "script.js",
      pattern: "atualizarContador\\(\\s*\\)\\s*;?\\s*$",
      message: "O contador é atualizado quando a página carrega",
    },
  ],
})

s.say("Veja como eu resolvi.")
s.type("script.js", "\n    atualizarContador()", { at: { after: "item.classList.toggle(\"concluida\")" } })
s.type("script.js", "\natualizarContador()\n")
s.run()
s.say("Agora o contador começa em 0 e acompanha cada tarefa adicionada ou concluída.")
s.say("Parabéns! Você juntou HTML, CSS e JavaScript em um app completo. Experimente melhorar: que tal um botão para apagar as concluídas?")

export const projetoTarefasLogica = s.build({
  id: "projeto-tarefas-logica",
  title: "A lógica do app",
  description: "Evento submit com preventDefault, criação de itens com createElement, classList.toggle e um contador de pendentes.",
})
