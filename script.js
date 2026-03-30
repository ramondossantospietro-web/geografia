/* ================================ */
/* SCRIPT JAVASCRIPT                */
/* ================================ */

// ========== NAVEGAÇÃO POR LINKS ==========
// Quando você clica em um link de navegação, a página faz scroll suave
// até a seção correspondente

document.addEventListener('DOMContentLoaded', function() {
    // Obter todos os links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Adicionar evento de click em cada link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Obter o arquivo HTML para o qual o link aponta
            const href = this.getAttribute('href');
            
            // Se for um link para página diferente, deixar navegação normal funcionar
            // Se for um link interno (#), fazer scroll suave
            
            // Remover a classe 'active' de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Adicionar a classe 'active' ao link clicado
            this.classList.add('active');
        });
    });
    
    // Definir qual link é active baseado na página atual
    updateActiveNavLink();
});

// Função para definir qual link de navegação é ativo
function updateActiveNavLink() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        // Se a href corresponde à página atual, marcá-la como ativa
        if (currentPage.includes(href) || 
            (currentPage.endsWith('/') && href === 'index.html') ||
            (currentPage.includes('index.html') && href === 'index.html') ||
            (currentPage.includes('tecnologia.html') && href === 'tecnologia.html') ||
            (currentPage.includes('exemplos.html') && href === 'exemplos.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ========== EFEITO SCROLL SUAVE ==========
// Quando a página é carregada pela primeira vez, verificar qual página é

window.addEventListener('load', function() {
    updateActiveNavLink();
});

// ========== ANIMAÇÃO DE ENTRADA DOS ELEMENTOS ==========
// Elementos de conteúdo aparecem com uma animação suave conforme a página carrega

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos com classes de animação
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
        '.content-section, .example-section'
    );
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// ========== BOTÃO VOLTAR AO TOPO ==========
// Criar um botão que aparece quando você faz scroll para baixo
// Clicá-lo leva você de volta ao topo da página com animação suave

function createScrollToTopButton() {
    // Criar o botão
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--cor-primaria, #0066cc);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
    `;
    
    document.body.appendChild(button);
    
    // Mostrar/ocultar o botão conforme a página faz scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    // Animar hover
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 4px 16px rgba(0, 102, 204, 0.4)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
    });
    
    // Fazer scroll para topo ao clicar
    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Criar o botão quando a página carrega
document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// ========== EFEITO DE HOVER NOS CARDS ==========
// Adicionar efeito visual quando o mouse passa sobre cards

function setupCardHoverEffects() {
    const cards = document.querySelectorAll(
        '.example-box, .motor-card, .advantage-card, .problem-card, .tech-feature'
    );
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.style.boxShadow || this.style.boxShadow === '') {
                this.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', setupCardHoverEffects);

// ========== RASTREAMENTO DE VERSÃO ==========
// Informação sobre quando o site foi criado

console.log(
    '%cSite de Globalização para Trabalho Escolar',
    'color: #0066cc; font-size: 20px; font-weight: bold;'
);
console.log(
    '%cDesenvolvido em 2026 para aprendizado de Geografia',
    'color: #666666; font-size: 14px;'
);
console.log(
    '%cConteúdo sobre Globalização e Tecnologia',
    'color: #666666; font-size: 14px;'
);

// ========== MELHORIAS DE ACESSIBILIDADE ==========
// Melhorar navegação por teclado

document.addEventListener('keydown', function(event) {
    // Pressionar 'H' para voltar ao início
    if (event.key === 'h' || event.key === 'H') {
        // Só fazer isso se não estiver digitando em um input
        if (!['INPUT', 'TEXTAREA'].includes(event.target.tagName)) {
            window.location.href = 'index.html';
        }
    }
});

// ========== CONTADOR DE VISITANTES (armazenamento local) ==========
// Contar quantas vezes a página foi visitada

function trackPageViews() {
    let viewCount = localStorage.getItem('pageViews') || 0;
    viewCount = parseInt(viewCount) + 1;
    localStorage.setItem('pageViews', viewCount);
    
    // Log para desenvolvedor (mostrado no console)
    if (viewCount === 1) {
        console.log('👋 Primeira visita! Bem-vindo ao site sobre Globalização!');
    } else {
        console.log(`📊 Você visitou este site ${viewCount} vezes!`);
    }
}

document.addEventListener('DOMContentLoaded', trackPageViews);

// ========== INFORMAÇÕES DE PERFORMANCE ==========
// Mostrar tempo de carregamento no console

window.addEventListener('load', function() {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    
    console.log(`⏱️ Tempo de carregamento da página: ${pageLoadTime}ms`);
});

// ========== FUNÇÃO AUXILIAR: ATIVAR LINK CORRETO NA NAVEGAÇÃO ==========
// Certifique-se de que o link correto é marcado como ativo quando a página carrega

function ensureCorrectActiveLink() {
    // Esta função é chamada para garantir que após navegação, o link correto fique ativo
    const currentFile = document.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        if (href === currentFile || 
            (currentFile === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Chamar quando página carrega
document.addEventListener('DOMContentLoaded', ensureCorrectActiveLink);

// ========== MODAL COM CONTEÚDO DETALHADO DOS CASOS ==========

// Dados dos casos com conteúdo completo
const casesData = {
    google: {
        titulo: 'Google',
        conteudo: [
            '<strong>O negócio:</strong> Acesso organizado a informação global. Google é hoje a principal forma pela qual 4.5 bilhões de pessoas buscam informação online.',
            '<strong>Globalização em ação:</strong> Google não é uma empresa isolada em um país. Opera em 190 países, oferecendo busca em 140+ idiomas. Possui data centers distribuídos em quase todos continentes, garantindo que dados viagem mínimamente antes de chegar aos usuários. Usuários pagam através de publicidade – anunciantes em qualquer país podem atingir públicos em qualquer outro país, globalizando até mesmo a propaganda.',
            '<strong>Impacto:</strong> Criou a primeira verdadeira "biblioteca universal" – qualquer pessoa com internet acessa informação de qualquer fonte mundial. Mas também concentrou imenso poder: Google controla 90% das buscas, decidindo essencialmente o que mundo vê.'
        ]
    },
    amazon: {
        titulo: 'Amazon',
        conteudo: [
            '<strong>O negócio:</strong> Marketplace que conecta vendedores e compradores globalmente. Iniciou vendendo livros online; agora vende praticamente tudo.',
            '<strong>Globalização em ação:</strong> Amazon criou sistema onde vendedor na India pode alcançar compradores no Brasil, com warehouses em ambas regiões garantindo entrega rápida. A empresa operação em 15+ países. Sistema logístico está integrado: uma compra dispara automáticamente processamento de pagamento internacional, atualização de inventário em tempo real, e coordenação com múltiplas transportadoras.',
            '<strong>Impacto:</strong> Democratizou comércio internacional para pequenos vendedores. Mas também consolidou poder de um único intermediário, tornando pequenos varejistas dependentes dessa plataforma.'
        ]
    },
    china: {
        titulo: 'China',
        conteudo: [
            '<strong>O fenômeno:</strong> Transformação de economia agrária para "fábrica do mundo". Em 40 anos, China passou de país em desenvolvimento para segunda maior economia global.',
            '<strong>Globalização em ação:</strong> Após abertura econômica nos anos 1980, China atraiu investimento multinacional massivamente. Hoje fabrica 70% dos toys globalmente, 50% dos smartphones, quantidade enorme de roupas e eletrônicos. Cadeias de suprimento conectam China a consumidores em todos continentes. Mas China é ao mesmo tempo consumidora: compra recursos naturais da Africa, carros de Germany, tecnologia de USA.',
            '<strong>Impacto:</strong> Criou classe média gigante, tirando centenas de milhões da pobreza. Mostrou como país em desenvolvimento pode integrar-se economicamente. Mas também concentrou poluição e criou dependência: economia global depende estabilidade na China.'
        ]
    },
    'redes-sociais': {
        titulo: 'Redes Sociais',
        conteudo: [
            '<strong>O fenômeno:</strong> Plataformas que conectam 5+ bilhões de pessoas globalmente numa comunidade virtual única, onde qualquer pessoa pode publicar e ser vista por trilhões de outras.',
            '<strong>Globalização em ação:</strong> Uma pessoa publica vídeo no TikTok em São Paulo. Em 24 horas, é visto por 100 milhões em diferentes continentes. Um movimento social começa em um país e espalha-se globalmente em horas (#MeToo, #BlackLivesMatter). Influenciadores digitais são consumidos globalmente. Linguagem, gírias, moda – tudo flui horizontalmente entre continentes sem intermediários tradicionais (TV, jornais).',
            '<strong>Impacto:</strong> Democratizou "voz" – qualquer pessoa pode ser ouvida globalmente. Mas também amplificou desinformação, cyberbullying, e criou dependência não-saudável em validação social.'
        ]
    },
    iphone: {
        titulo: 'O iPhone (Cadeia de Suprimento)',
        conteudo: [
            '<strong>O exemplo:</strong> Um smartphone manufaturado reúne componentes de 20+ países antes de chegar ao consumidor final.',
            '<strong>Globalização em ação:</strong> Processador: projetado USA, frequentemente fabricado Taiwan. Tela: Samsung (Korea) ou LG (Korea). Câmera: Sony (Japan). Bateria: BYD (China). Rare earth minerals: Myanmar, Congo. Montagem: Foxconn (China). Distribuição: navios internacionais. Venda: 150+ países. Nenhum país faz o iPhone sozinho – é verdadeiramente produto global, resultado de especialização e integração.',
            '<strong>Impacto:</strong> Demonstra interdependência total entre economias. Mostra eficiência de cadeias globais. Mas também mostra vulnerabilidade: interrupção em qualquer link afeta produto inteiro.'
        ]
    },
    'covid-19': {
        titulo: 'Pandemia COVID-19',
        conteudo: [
            '<strong>O evento:</strong> Crise de saúde em Wuhan, China em late 2019 rapidamente se tornou pandemia global, infectando 700+ milhões e paralizando economia mundial.',
            '<strong>Globalização em ação:</strong> Vírus se espalhou globalmente em semanas via viagens aéreas internacionais. Economia interconectada foi paralisada simultaneamente: fábricas fecharam em China, causando falta de componentes internacionalmente. Pesquisadores globalmente compartilharam dados em tempo real, levando a vacinação notavelmente rápida. Cadeias de suprimento globalizadas foram expostas: falta de semicondutores, chips, vacinas.',
            '<strong>Impacto:</strong> Demonstrou visceralmente quanto mundo é integrado e interdependente. Uma crise local se torna crise global em dias. Mas também mostrou capacidade de resposta coordenada global quando existe vontade política.'
        ]
    }
};

// Inicializar modal quando o DOM está pronto
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('modal-detalhes');
    const modalContent = document.querySelector('.modal-content');
    const closeBtn = document.querySelector('.modal-close');
    const cardButtons = document.querySelectorAll('.card-button');
    
    // Evento para fechar modal clicando no X
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('active');
        modalContent.style.backgroundImage = 'none';
    });
    
    // Evento para fechar modal clicando fora dele
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            modalContent.style.backgroundImage = 'none';
        }
    });
    
    // Evento para cada botão "Saiba mais"
    cardButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const caseId = this.getAttribute('data-case');
            const imageUrl = this.getAttribute('data-image');
            const caseData = casesData[caseId];
            
            if (caseData) {
                // Adicionar imagem de fundo ao card do modal
                if (imageUrl) {
                    modalContent.style.backgroundImage = `url('${imageUrl}')`;
                }
                
                // Preencher modal
                document.getElementById('modal-titulo').textContent = caseData.titulo;
                const modalBody = document.getElementById('modal-body');
                modalBody.innerHTML = '';
                
                caseData.conteudo.forEach(paragrafo => {
                    const p = document.createElement('p');
                    p.innerHTML = paragrafo;
                    modalBody.appendChild(p);
                });
                
                // Mostrar modal
                modal.classList.add('active');
            }
        });
    });
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modal.classList.remove('active');
            modalContent.style.backgroundImage = 'none';
        }
    });
});

// ========== ATALHO PARA ABRIR DEVELOPER TOOLS ==========
// Pressionar F12 para abrir/fechar developer tools (navegador faz isso automaticamente)
// Este é apenas um log informativo

console.log('%c💡 Dica: Pressione F12 para ver o código-fonte (Developer Tools)', 
    'color: #00ccff; font-size: 12px; font-style: italic;');
console.log('');
console.log('%c📚 Conteúdos do site:', 
    'color: #0066cc; font-size: 14px; font-weight: bold;');
console.log('  • index.html - Definição e história da globalização');
console.log('  • tecnologia.html - Globalização e tecnologia em profundidade');
console.log('  • exemplos.html - Exemplos reais de globalização');
console.log('');
console.log('%c✨ Funcionalidades JavaScript ativas:', 
    'color: #0066cc; font-size: 14px; font-weight: bold;');
console.log('  • ✓ Navegação com links ativos');
console.log('  • ✓ Scroll suave');
console.log('  • ✓ Botão voltar ao topo');
console.log('  • ✓ Animações de entrada');
console.log('  • ✓ Rastreamento de visitas');
console.log('  • ✓ Modal com conteúdo detalhado');
console.log('');
