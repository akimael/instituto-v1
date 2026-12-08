// ==============================
// CARROSSEL DE IMAGENS
// ==============================
const slides = document.querySelectorAll(".slide");
const pontos = document.querySelectorAll(".ponto");
const botaoAnterior = document.querySelector(".seta.anterior");
const botaoProximo = document.querySelector(".seta.proximo");

let slideAtual = 0;
let intervaloCarrossel;

function mostrarSlide(indice) {
    if (!slides.length) return;

    slides.forEach(slide => slide.classList.remove("ativo"));
    pontos.forEach(ponto => ponto.classList.remove("ativo"));

    slideAtual = (indice + slides.length) % slides.length;

    slides[slideAtual].classList.add("ativo");
    if (pontos[slideAtual]) pontos[slideAtual].classList.add("ativo");
}

function mudarSlide(direcao) {
    mostrarSlide(slideAtual + direcao);
    reiniciarCarrossel();
}

function irParaSlide(indice) {
    mostrarSlide(indice);
    reiniciarCarrossel();
}

function iniciarCarrossel() {
    intervaloCarrossel = setInterval(() => {
        mostrarSlide(slideAtual + 1);
    }, 5000);
}

function reiniciarCarrossel() {
    clearInterval(intervaloCarrossel);
    iniciarCarrossel();
}

if (slides.length > 0) {
    botaoAnterior.addEventListener("click", () => mudarSlide(-1));
    botaoProximo.addEventListener("click", () => mudarSlide(1));

    pontos.forEach((ponto, indice) => {
        ponto.addEventListener("click", () => irParaSlide(indice));
    });

    iniciarCarrossel();
}

// ==============================
// MENU PARA CELULAR
// ==============================
const botaoMenu = document.querySelector(".menu-toggle");
const navegacao = document.querySelector(".navegacao");

botaoMenu.addEventListener("click", () => {
    const menuAberto = navegacao.classList.toggle("aberta");
    botaoMenu.setAttribute("aria-expanded", menuAberto);
});

document.querySelectorAll(".navegacao a").forEach(link => {
    link.addEventListener("click", () => {
        navegacao.classList.remove("aberta");
        botaoMenu.setAttribute("aria-expanded", "false");
    });
});

// ==============================
// FORMULÁRIO DE INSCRIÇÃO
// ==============================
// Neste momento, o formulário apenas valida os campos
// e apresenta uma confirmação demonstrativa.
// Para receber inscrições de verdade, será necessário
// conectar um backend ou serviço de formulários.
const formulario = document.querySelector(".formulario-inscricao");
const mensagemFormulario = document.querySelector(".mensagem-form");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!formulario.reportValidity()) return;

    mensagemFormulario.textContent =
        "Formulário preenchido! O envio real será habilitado quando conectarmos o sistema de inscrições.";

    formulario.reset();
});

// ==============================
// ANO AUTOMÁTICO NO RODAPÉ
// ==============================
document.querySelector("#ano").textContent = new Date().getFullYear();
