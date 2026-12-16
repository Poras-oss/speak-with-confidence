import type { PageContent } from "../types";

const page: PageContent = {
  title: "Simulação de entrevista de emprego por voz: treine falando",
  description:
    "Simulação de entrevista de emprego falada, não digitada. O entrevistador fala, ouve e aprofunda. O relatório traz ritmo, palavras de preenchimento e pausas.",
  h1: "Simulação de entrevista de emprego por voz: responda em voz alta",
  lead: "Uma simulação de entrevista por voz é uma entrevista de treino em que você fala em vez de digitar. Aqui o entrevistador fala, ouve sua resposta e faz uma pergunta de aprofundamento com base no que você disse. O relatório mostra seu ritmo, suas palavras de preenchimento e suas pausas ao lado da transcrição.",
  blocks: [
    { t: "h2", text: "O que acontece em uma rodada" },
    {
      t: "ol",
      items: [
        "Você informa o cargo e adiciona seu currículo e a descrição da vaga, se tiver.",
        "O entrevistador faz a primeira pergunta em voz alta.",
        "Você responde pelo microfone. Não é preciso apertar nada entre uma fala e outra: ele percebe quando você para.",
        "Ele aprofunda sua resposta ou passa para a próxima pergunta planejada. Uma rodada tem 3, 5 ou 7 perguntas planejadas.",
        "O relatório fica pronto quando a rodada termina.",
      ],
    },

    { t: "h2", text: "O que a fala mostra e a digitação esconde" },
    {
      t: "p",
      text: "Uma resposta digitada pode ser editada até ficar boa de ler. Uma resposta falada sai uma vez só, na velocidade em que você fala quando está nervoso.",
    },
    {
      t: "p",
      text: 'O ritmo é a primeira coisa que a digitação esconde. É comum acelerar sob pressão sem perceber, e uma transcrição com marcação de tempo mostra isso. As palavras de preenchimento são a segunda, já que ninguém digita "um" (o "hã" do inglês). O [contador de palavras de preenchimento](/tools/filler-word-counter) conta essas palavras em qualquer transcrição. Falar também mostra como você começa: quanto tempo leva para iniciar, e se a primeira frase responde à pergunta ou fica rodeando.',
    },
    {
      t: "p",
      text: "Uma resposta que você já disse em voz alta uma vez também é mais fácil de dizer pela segunda vez. Ler respostas prontas não dá isso.",
    },

    { t: "h2", text: "O que é medido" },
    {
      t: "p",
      text: "Estas medidas vêm da marcação de tempo da gravação, por isso são iguais todas as vezes:",
    },
    {
      t: "table",
      head: ["Medida", "O que é"],
      rows: [
        ["Ritmo", "Palavras por minuto enquanto você fala, em cada resposta e no total."],
        [
          "Palavras de preenchimento",
          "Uma contagem para cada resposta, e a taxa por minuto na rodada inteira.",
        ],
        ["Hesitações", "Pausas de 1,5 segundo ou mais no meio de uma resposta."],
        ["Demora para começar", "Quanto tempo você levou para começar depois do fim da pergunta."],
        [
          "Clareza",
          "O grau de certeza do reconhecedor de fala sobre as suas palavras. Uma nota baixa em uma resposta costuma indicar fala embolada ou ruído de fundo.",
        ],
      ],
    },
    {
      t: "p",
      text: "A avaliação por escrito se apoia nessas medidas. Para cada resposta, ela cita o que você disse, aponta o que faltou e traz uma versão mais forte com os seus próprios fatos.",
    },

    { t: "h2", text: "Três entrevistadores" },
    { t: "p", text: "A mesma resposta vaga recebe uma reação diferente de cada um deles." },
    {
      t: "ul",
      items: [
        "Amigável (Friendly). Acolhedor e paciente. Bom para uma primeira rodada ou para acalmar os nervos.",
        "Neutro (Neutral). Profissional e equilibrado. O mais próximo de uma entrevista real típica.",
        "Exigente (Tough). Cético e rápido. Interrompe quem se alonga e questiona afirmações.",
      ],
    },

    { t: "h2", text: "Como aproveitar melhor cada rodada" },
    {
      t: "ul",
      items: [
        "Fique de pé, ou sente do jeito que vai sentar na entrevista de verdade.",
        "Refaça uma resposta fraca na hora, em vez de começar uma rodada nova. É na segunda tentativa que a melhora aparece.",
        'Quando perceber que vai dizer "um", pare e não diga nada. Uma pausa de um segundo soa normal para quem ouve.',
        "Use seu currículo de verdade. A [simulação de entrevista baseada no currículo](/ai-mock-interview-from-resume) pergunta sobre os trabalhos que você listou.",
      ],
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "Do que eu preciso?",
          a: "De um microfone e de um navegador atualizado no computador. Chrome e Edge funcionam melhor. Fones de ouvido ajudam, porque evitam que a voz do entrevistador seja captada como se fosse a sua.",
        },
        {
          q: "O entrevistador vai me interromper?",
          a: "O entrevistador Exigente corta quando a resposta se alonga demais. O Amigável e o Neutro esperam você terminar.",
        },
        { q: "Quais idiomas ele entende?", a: "Inglês, hindi, japonês, coreano, português, espanhol, alemão e francês. O entrevistador só fala as perguntas em voz alta em inglês. Nos outros idiomas, as perguntas aparecem em texto e você responde em voz alta." },
        {
          q: "Quem ouve minhas gravações?",
          a: "Sua fala é enviada para transcrição, e o texto é enviado ao modelo de IA para escrever as respostas do entrevistador e o relatório. As gravações que você pode ouvir de novo ficam na memória do seu navegador e somem quando você fecha a aba.",
        },
        {
          q: "Fico muito nervoso ao falar. Por onde começo?",
          a: "Escolha o entrevistador Amigável e a rodada curta, de três perguntas. Se ainda for demais, o app tem um exercício de sessenta segundos sobre um tema, sem entrevistador nenhum.",
        },
      ],
    },
  ],
};

export default page;
