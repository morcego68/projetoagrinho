// Dados dos projetos
const projetos = [
    {
        titulo: "Horta Vertical",
        descricao: "Projeto de horta vertical para espaços urbanos pequenos",
        imagem: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?ixlib=rb-4.0.3",
        impacto: "+50 famílias beneficiadas"
    },
    {
        titulo: "Compostagem Comunitária",
        descricao: "Transformando resíduos orgânicos em adubo para hortas",
        imagem: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3",
        impacto: "-30% de lixo nos aterros"
    },
    {
        titulo: "Feira do Produtor",
        descricao: "Conectando agricultores locais aos consumidores urbanos",
        imagem: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?ixlib=rb-4.0.3",
        impacto: "+100 agricultores parceiros"
    },
    {
        titulo: "Tecnologia no Campo",
        descricao: "Uso de drones e IoT para agricultura de precisão",
        imagem: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-4.0.3",
        impacto: "+40% de produtividade"
    }
];

// Dados da galeria
const galeriaImagens = [
    { url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?ixlib=rb-4.0.3", titulo: "Plantio Sustentável" },
    { url: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?ixlib=rb-4.0.3", titulo: "Colheita Orgânica" },
    { url: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?ixlib=rb-4.0.3", titulo: "Horta Urbana" },
    { url: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3", titulo: "Irrigação Eficiente" },
    { url: "https://images.unsplash.com/photo-1455577380025-4321f1e1dca7?ixlib=rb-4.0.3", titulo: "Agricultura Familiar" },
    { url: "https://images.unsplash.com/photo-1466637574441-749b8f1943ff?ixlib=rb-4.0.3", titulo: "Tecnologia Agrícola" }
];

// Função para carregar projetos
function carregarProjetos() {
    const projetosGrid = document.getElementById('projetosGrid');
    
    projetos.forEach(projeto => {
        const card = document.createElement('div');
        card.className = 'projeto-card';
        card.innerHTML = `
            <div class="projeto-img" style="background-image: url('${projeto.imagem}')"></div>
            <div class="projeto-info">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <p><strong>Impacto:</strong> ${projeto.impacto}</p>
                <button onclick="alert('Saiba mais sobre ${projeto.titulo}')" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    Saiba Mais
                </button>
            </div>
        `;
        projetosGrid.appendChild(card);
    });
}

// Função para carregar galeria
function carregarGaleria() {
    const galeriaGrid = document.getElementById('galeriaGrid');
    
    galeriaImagens.forEach(imagem => {
        const item = document.createElement('div');
        item.className = 'galeria-item';
        item.innerHTML = `
            <img src="${imagem.url}" alt="${imagem.titulo}">
            <div class="galeria-overlay">
                <h4>${imagem.titulo}</h4>
            </div>
        `;
        item.onclick = () => abrirModal(imagem.url, imagem.titulo);
        galeriaGrid.appendChild(item);
    });
}

// Modal para galeria
function abrirModal(imagemUrl, titulo) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <img src="${imagemUrl}" alt="${titulo}">
            <h3 style="color: white; text-align: center; margin-top: 1rem;">${titulo}</h3>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    const closeBtn = modal.querySelector('.close');
    closeBtn.onclick = () => modal.remove();
    
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };
}

// Função para mostrar mensagem do botão CTA
function mostrarMensagem() {
    alert('Bem-vindo ao projeto Agrinho! 🌱\n\nJuntos podemos construir um futuro mais sustentável, conectando o campo e a cidade!');
}

// Menu mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Formulário de contato
document.getElementById('contatoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;
    
    if(nome && email && mensagem) {
        alert(`Obrigado ${nome}! Sua mensagem foi enviada com sucesso.\n\nEntraremos em contato em breve!`);
        this.reset();
    } else {
        alert('Por favor, preencha todos os campos!');
    }
});

// Scroll suave para as seções
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animação de scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if(window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Contador de visitas (simulado)
let contadorVisitas = localStorage.getItem('visitas') || 0;
contadorVisitas++;
localStorage.setItem('visitas', contadorVisitas);

// Adicionar um pequeno ícone de notificação
const notificacao = document.createElement('div');
notificacao.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 10px 20px;
    border-radius: 50px;
    cursor: pointer;
    z-index: 1000;
    font-size: 14px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    animation: fadeInUp 0.5s ease;
`;

if(contadorVisitas == 1) {
    notificacao.innerHTML = '🌱 Seja bem-vindo ao Agrinho!';
} else {
    notificacao.innerHTML = `🌱 Você já visitou o Agrinho ${contadorVisitas} vezes!`;
}

document.body.appendChild(notificacao);

setTimeout(() => {
    notificacao.style.opacity = '0';
    setTimeout(() => notificacao.remove(), 1000);
}, 3000);

// Carregar conteúdo dinâmico
document.addEventListener('DOMContentLoaded', () => {
    carregarProjetos();
    carregarGaleria();
    
    // Adicionar ano atual no footer
    const anoAtual = new Date().getFullYear();
    const footerText = document.querySelector('.footer-bottom p');
    if(footerText) {
        footerText.innerHTML = `&copy; ${anoAtual} Agrinho - Todos os direitos reservados`;
    }
});

// Efeito de digitação no título
const tituloHero = document.querySelector('.hero-content h1');
const textoOriginal = tituloHero.textContent;
tituloHero.textContent = '';

let i = 0;
function digitarTexto() {
    if(i < textoOriginal.length) {
        tituloHero.textContent += textoOriginal.charAt(i);
        i++;
        setTimeout(digitarTexto, 100);
    }
}

setTimeout(digitarTexto, 500);