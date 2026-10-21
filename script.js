function clickMenu() {
    const items = document.getElementById('items');
    const aberto = items.classList.toggle('aberto');
    document.querySelector('.nav-direita button').setAttribute('aria-expanded', aberto);
}


function toggleFaq(botao) {
const item = botao.closest('.faq-item');
const estavaAberto = item.classList.contains('aberto');

document.querySelectorAll('.faq-item.aberto').forEach((aberto) => {
aberto.classList.remove('aberto');
aberto.querySelector('button').setAttribute('aria-expanded', 'false');
});

if (!estavaAberto) {
item.classList.add('aberto');
botao.setAttribute('aria-expanded', 'true');
}
}

const carrossel = document.querySelector('.carrossel');
const slides = [...carrossel.querySelectorAll('blockquote')];
const pontos = [...document.querySelectorAll('.carrossel-pontos .ponto')];
const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');

let atual = -1;

function indiceMaisProximo() {
    const centro = carrossel.scrollLeft + carrossel.clientWidth / 2;
    let melhor = 0;
    let menorDistancia = Infinity;

    slides.forEach((slide, i) => {
        const centroSlide = slide.offsetLeft + slide.offsetWidth / 2;
        const distancia = Math.abs(centro - centroSlide);
        if (distancia < menorDistancia) {
            menorDistancia = distancia;
            melhor = i;
        }
    });
    return melhor;
}

function atualizarPontos() {
    const i = indiceMaisProximo();
    if (i === atual) return;
    atual = i;

    pontos.forEach((ponto, n) => {
        const ativo = n === i;
        ponto.classList.toggle('ativo', ativo);
        if (ativo) ponto.setAttribute('aria-current', 'true');
        else ponto.removeAttribute('aria-current');
    });
}

// Atualiza durante o scroll, no máximo uma vez por frame
let pendente = false;
carrossel.addEventListener('scroll', () => {
    if (pendente) return;
    pendente = true;
    requestAnimationFrame(() => {
        atualizarPontos();
        pendente = false;
    });
}, { passive: true });

// Reajusta ao redimensionar
window.addEventListener('resize', atualizarPontos);

// Clique no ponto
pontos.forEach((ponto, i) => {
    ponto.addEventListener('click', () => {
        slides[i].scrollIntoView({
            behavior: reduzir.matches ? 'auto' : 'smooth',
            inline: 'center',
            block: 'nearest'
        });
    });
});
atualizarPontos();