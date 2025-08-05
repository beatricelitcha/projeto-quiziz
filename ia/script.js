const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "É um dia ensolarado de verão. Qual a sua vibe?",
        alternativas: [
            {
                texto: "Quero relaxar na praia com algo refrescante.",
                afirmacao: "Você é como uma melancia: refrescante e amado no verão."
            },
            {
                texto: "Prefiro aproveitar para fazer algo produtivo.",
                afirmacao: "Você é como uma maçã: clássico, saudável e confiável."
            }
        ]
    },
    {
        enunciado: "Se fosse uma cor, qual seria?",
        alternativas: [
            {
                texto: "Amarelo vibrante.",
                afirmacao: "Você é como um abacaxi: cheio de energia e um pouco exótico."
            },
            {
                texto: "Vermelho marcante.",
                afirmacao: "Você é como um morango: doce e cheio de charme."
            }
        ]
    },
    {
        enunciado: "Você prefere doces ou algo mais ácido?",
        alternativas: [
            {
                texto: "Doces, sempre!",
                afirmacao: "Você é como uma banana: doce, fácil de lidar e versátil."
            },
            {
                texto: "Algo mais azedinho.",
                afirmacao: "Você é como uma laranja: energético e cheio de vitamina."
            }
        ]
    },
    {
        enunciado: "Num grupo de amigos, você é mais...",
        alternativas: [
            {
                texto: "O que anima todo mundo.",
                afirmacao: "Você é como uma uva: pequeno, mas faz toda a diferença no grupo."
            },
            {
                texto: "O que dá conselhos e ajuda a resolver problemas.",
                afirmacao: "Você é como um kiwi: cheio de camadas e surpresas."
            }
        ]
    },
    {
        enunciado: "Se pudesse escolher um superpoder, qual seria?",
        alternativas: [
            {
                texto: "Trazer alegria para todos ao meu redor.",
                afirmacao: "Você é como um morango: espalha felicidade por onde passa."
            },
            {
                texto: "Ajudar as pessoas a terem mais energia e saúde.",
                afirmacao: "Você é como uma laranja: um verdadeiro reforço positivo para todos."
            }
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Você é...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();