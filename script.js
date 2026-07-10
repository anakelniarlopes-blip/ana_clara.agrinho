// ==========================================================================
// 1. GESTÃO DE DADOS (Data-Driven UI)
// ==========================================================================

// Dados Atuais da Classificação VNL
const DATA_VNL = [
    { posicao: 1, pais: "Itália", pontos: 27, vitorias: 9 },
    { posicao: 2, pais: "Brasil", pontos: 24, vitorias: 8 },
    { posicao: 3, pais: "Polônia", pontos: 22, vitorias: 7 },
    { posicao: 4, pais: "Japão", pontos: 20, vitorias: 7 },
    { posicao: 5, pais: "Estados Unidos", pontos: 18, vitorias: 6 },
    { posicao: 6, pais: "França", pontos: 15, vitorias: 5 },
    { posicao: 7, pais: "Turquia", pontos: 12, vitorias: 4 },
    { posicao: 8, pais: "Sérvia", pontos: 9, vitorias: 3 }
];

const DATA_MODALIDADES = [
    { title: "Vôlei de Quadra", desc: "Disputado por duas equipes de 6 jogadores em uma quadra coberta dividida por uma rede alta." },
    { title: "Vôlei de Praia", desc: "Duplas competindo na areia. Exige enorme resistência física sob o sol e dinâmica de vento." },
    { title: "Vôlei Sentado", desc: "Modalidade Paraolímpica fantástica para atletas com deficiências locomotoras. Rede mais baixa." }
];

const DATA_FUNDAMENTOS = [
    { title: "Saque", desc: "O início do jogo. Pode ser por baixo, por cima ou em suspensão (saque viagem)." },
    { title: "Manchete", desc: "Técnica de defesa e recepção feita com os antebraços unidos para amortecer a bola." },
    { title: "Toque/Levantamento", desc: "Ação refinada usando as pontas dos dedos para armar o ataque perfeito." },
    { title: "Ataque (Cortada)", desc: "Golpe rápido e violento enviado para o chão da quadra adversária." }
];

// Renderização Dinâmica: Tabela VNL
function renderVNL() {
    const tableBody = document.getElementById('vnl-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = DATA_VNL.map(selecao => `
        <tr>
            <td><strong>${selecao.posicao}º</strong></td>
            <td>${selecao.pais}</td>
            <td>${selecao.pontos}</td>
            <td>${selecao.vitorias}</td>
        </tr>
    `).join('');
}

// Renderização Dinâmica: Cards de Modalidades
function renderModalidades() {
    const grid = document.getElementById('modalidades-grid');
    if (!grid) return;
    
    grid.innerHTML = DATA_MODALIDADES.map(item => `
        <article class="card">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </article>
    `).join('');
}

// Renderização Dinâmica: Itens do Carrossel de Fundamentos
function renderFundamentos() {
    const track = document.getElementById('carousel-track');
    if (!track) return;
    
    track.innerHTML = DATA_FUNDAMENTOS.map(item => `
        <div class="carousel-item">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </div>
    `).join('');
}

// ==========================================================================
// 2. COMPONENTE: CARROSSEL FUNCIONAL
// ==========================================================================
let currentSlide = 0;

function setupCarousel() {
    const nextBtn = document.getElementById('carousel-next');
    const prevBtn = document.getElementById('carousel-prev');
    const track = document.getElementById('carousel-track');
    
    if(!nextBtn || !prevBtn || !track) return;

    function updateCarousel() {
        const amountToMove = currentSlide * -100;
        track.style.transform = `translateX(${amountToMove}%)`;
    }

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % DATA_FUNDAMENTOS.length;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + DATA_FUNDAMENTOS.length) % DATA_FUNDAMENTOS.length;
        updateCarousel();
    });
}

// ==========================================================================
// 3. ACESSIBILIDADE GLOBAL (Fontes e Contraste)
// ==========================================================================
function setupAccessibility() {
    let fontScale = 100;
    const body = document.body;

    document.getElementById('btn-contrast').addEventListener('click', () => {
        body.classList.toggle('high-contrast');
    });

    document.getElementById('btn-font-increase').addEventListener('click', () => {
        if(fontScale < 140) {
            fontScale += 10;
            document.documentElement.style.setProperty('--base-font-size', `${fontScale}%`);
        }
    });

    document.getElementById('btn-font-decrease').addEventListener('click', () => {
        if(fontScale > 90) {
            fontScale -= 10;
            document.documentElement.style.setProperty('--base-font-size', `${fontScale}%`);
        }
    });
}

// ==========================================================================
// 4. ANIMAÇÃO: SCROLL REVEAL
// ==========================================================================
function setupScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.85;
        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal();
}

// Inicialização de todas as camadas do App
document.addEventListener('DOMContentLoaded', () => {
    renderVNL();
    renderModalidades();
    renderFundamentos();
    setupCarousel();
    setupAccessibility();
    setupScrollReveal();
});