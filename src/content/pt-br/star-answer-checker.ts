import type { PageContent } from "../types";

const page: PageContent = {
  title: "Verificador de respostas STAR: grátis e sem cadastro",
  description:
    "Cole uma resposta de entrevista e veja se tem situação, tarefa, ação e resultado, quanto dela é ação e quanto tempo leva para dizer. Grátis, no navegador.",
  h1: "Verificador de respostas STAR",
  lead: "Cole uma resposta de entrevista escrita em inglês. O verificador marca quais frases parecem ser situation (situação), task (tarefa), action (ação) e result (resultado), mostra quanto da resposta é ação e estima quanto tempo ela leva para ser dita. É gratuito e não pede conta.",
  closing:
    "O verificador lê a estrutura. Uma simulação de entrevista testa se a resposta se sustenta diante de uma pergunta de aprofundamento.",
  blocks: [
    { t: "tool", id: "star-checker" },

    { t: "h2", text: "Como usar" },
    {
      t: "ol",
      items: [
        'Escreva a sua resposta a uma pergunta comportamental, como "tell me about a time you failed" (conte sobre uma vez em que você fracassou).',
        "Cole o texto. Cada frase recebe o rótulo da parte com que mais se parece.",
        "Corrija o que a lista de verificação aponta e verifique de novo.",
        "Diga a versão final em voz alta e cronometre.",
      ],
    },

    { t: "h2", text: "O que ele verifica" },
    {
      t: "table",
      head: ["Verificação", "O que passa"],
      rows: [
        [
          "As quatro partes",
          "Pelo menos uma frase de situação, uma de tarefa, uma de ação e uma de resultado.",
        ],
        ["Parcela de ação", "Metade ou mais das palavras está em frases de ação."],
        [
          "Um número no resultado",
          "O resultado traz um número: uma porcentagem, um valor ou um tempo.",
        ],
        [
          '"I" (eu) mais do que "we" (nós)',
          'Você diz "I" pelo menos tantas vezes quanto "we".',
        ],
        ["Tamanho", "Entre 150 e 300 palavras, o que dá de um a dois minutos falando."],
      ],
    },
    {
      t: "p",
      text: "As metas seguem a orientação habitual para respostas STAR, explicada no [guia do método STAR](/guides/star-method).",
    },

    { t: "h2", text: "O que ele não consegue fazer" },
    {
      t: "p",
      text: "O verificador funciona comparando palavras e expressões. Ele não entende a sua resposta e não sabe dizer se a história é boa, se o resultado impressiona ou se ela responde à pergunta que fizeram a você. Uma frase pode receber o rótulo errado, principalmente quando mistura duas partes. Trate os rótulos como um convite para reler, e confie na sua própria leitura quando discordar.",
    },
    {
      t: "p",
      text: "Para um retorno sobre o conteúdo, uma [simulação de entrevista por voz](/voice-mock-interview) faz a pergunta, aprofunda a sua resposta e escreve um relatório que cita o que você disse.",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        { q: "É gratuito?", a: "É. Não há conta nem limite." },
        {
          q: "Para onde vai a minha resposta?",
          a: "Para lugar nenhum. A verificação roda no seu navegador, e esta página não envia o que você cola.",
        },
        {
          q: "Funciona em outros idiomas?",
          a: "Não. Ele só reconhece palavras e expressões em inglês.",
        },
        {
          q: "Com quais perguntas devo testar?",
          a: "Com qualquer pergunta sobre um acontecimento passado. Há uma lista de 30 no guia de [perguntas de entrevista comportamental](/guides/behavioral-interview-questions).",
        },
      ],
    },
  ],
};

export default page;
