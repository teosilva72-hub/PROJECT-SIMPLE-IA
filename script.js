// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Carregar tema salvo do localStorage ou usar o tema claro como padrão
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

// Função para alternar o tema
function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Adicionar animação suave
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
}

// Event listener para o botão de tema
themeToggle.addEventListener('click', toggleTheme);

// Atalho de teclado para alternar tema (Ctrl + Shift + T)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'T') {
        toggleTheme();
    }
});

// ===== CAR FILTER =====
const filterButtons = document.querySelectorAll('.filter-btn');
const carCards = document.querySelectorAll('.car-card');

// Função para filtrar carros
function filterCars(brand) {
    carCards.forEach(card => {
        const cardBrand = card.getAttribute('data-brand');
        
        if (brand === 'all' || cardBrand === brand) {
            card.classList.remove('hidden');
            // Adicionar animação de entrada
            card.style.animation = 'fadeIn 0.5s ease-out';
        } else {
            card.classList.add('hidden');
        }
    });
}

// Event listeners para os botões de filtro
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remover classe active de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Adicionar classe active ao botão clicado
        button.classList.add('active');
        
        // Filtrar carros
        const filter = button.getAttribute('data-filter');
        filterCars(filter);
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== CONTACT FORM =====
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Pegar os valores do formulário
    const formData = new FormData(contactForm);
    
    // Simulação de envio (em produção, você enviaria para um servidor)
    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    
    // Limpar o formulário
    contactForm.reset();
});

// ===== DETAILS BUTTON =====
const detailsButtons = document.querySelectorAll('.details-btn');

detailsButtons.forEach(button => {
    button.addEventListener('click', function() {
        const carCard = this.closest('.car-card');
        const carName = carCard.querySelector('.car-name').textContent;
        const carPrice = carCard.querySelector('.car-price').textContent;
        
        showNotification(`Você está interessado no ${carName}!\nValor: ${carPrice}\n\nEm breve um consultor entrará em contato.`, 'info');
    });
});

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
        white-space: pre-line;
        font-weight: 500;
    `;
    
    notification.textContent = message;
    
    // Adicionar ao body
    document.body.appendChild(notification);
    
    // Adicionar animação CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }
    
    // Remover após 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
    
    // Permitir fechar clicando
    notification.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
}

// ===== SCROLL EFFECTS =====
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Adicionar sombra ao header ao rolar
    if (currentScroll > 0) {
        header.style.boxShadow = '0 5px 20px var(--shadow)';
    } else {
        header.style.boxShadow = '0 2px 10px var(--shadow)';
    }
    
    lastScroll = currentScroll;
});

// ===== CARD HOVER 3D EFFECT =====
carCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
});

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    // Adicionar classe loaded ao body após o carregamento
    document.body.classList.add('loaded');
    
    // Animar cards de entrada
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observar todos os cards
    carCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// ===== EASTER EGG =====
let clickCount = 0;
const logo = document.querySelector('.logo h1');

logo.addEventListener('click', () => {
    clickCount++;
    
    if (clickCount === 5) {
        showNotification('🏎️ Você descobriu o easter egg! Bem-vindo ao mundo dos carros de luxo! 🏁', 'success');
        
        // Adicionar efeito especial
        document.body.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 500);
        
        clickCount = 0;
    }
});

// Adicionar animação de pulso
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
`;
document.head.appendChild(pulseStyle);

// ===== CONTADOR DE CARROS =====
function updateCarCount() {
    const visibleCars = document.querySelectorAll('.car-card:not(.hidden)').length;
    const totalCars = carCards.length;
    
    // Você pode adicionar um elemento para mostrar a contagem se desejar
    console.log(`Mostrando ${visibleCars} de ${totalCars} carros`);
}

// Atualizar contagem ao filtrar
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        setTimeout(updateCarCount, 100);
    });
});

// ===== MENSAGEM DE BOAS-VINDAS =====
console.log('%c🏎️ Bem-vindo ao Luxury Cars!', 'font-size: 20px; color: #1c69d4; font-weight: bold;');
console.log('%cSite desenvolvido com HTML, CSS e JavaScript', 'font-size: 14px; color: #666;');
console.log('%cAproveite a navegação! 🏁', 'font-size: 14px; color: #dc0000;');

// Mostrar notificação de boas-vindas
setTimeout(() => {
    showNotification('Bem-vindo ao Luxury Cars! Explore nossa coleção exclusiva de BMW e Ferrari. 🏎️', 'info');
}, 1000);
