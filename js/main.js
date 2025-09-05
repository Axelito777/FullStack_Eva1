// JavaScript para MTB Components
// Funcionalidades principales de la página

// Variable para rastrear qué tarjeta está expandida
let expandedCard = null;

// Función para expandir/contraer tarjetas
function expandCard(cardNumber) {
    const allCards = document.querySelectorAll('.card');
    const currentCard = allCards[cardNumber - 1];
    const currentContent = currentCard.querySelector('.card-content');
    
    // Si la misma tarjeta está expandida, la contraemos
    if (expandedCard === cardNumber) {
        currentContent.classList.add('hidden');
        currentCard.style.transform = 'scale(1)';
        currentCard.style.zIndex = '1';
        expandedCard = null;
        return;
    }
    
    // Contraer la tarjeta previamente expandida
    if (expandedCard !== null) {
        const prevCard = allCards[expandedCard - 1];
        const prevContent = prevCard.querySelector('.card-content');
        prevContent.classList.add('hidden');
        prevCard.style.transform = 'scale(1)';
        prevCard.style.zIndex = '1';
    }
    
    // Expandir la tarjeta actual
    currentContent.classList.remove('hidden');
    currentCard.style.transform = 'scale(1.05)';
    currentCard.style.zIndex = '10';
    expandedCard = cardNumber;
    
    // Scroll suave hacia la tarjeta expandida
    currentCard.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
    });
}

// Función para controlar videos
function setupVideoControls() {
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        // Prevenir descarga y menú contextual
        video.addEventListener('contextmenu', function(e) {
            e.preventDefault();
        });
        
        // Controlar reproducción
        video.addEventListener('loadstart', function() {
            this.setAttribute('controlslist', 'nodownload noremoteplayback');
        });
        
        // Mostrar controles personalizados al hacer hover
        video.addEventListener('mouseenter', function() {
            this.setAttribute('controls', 'true');
        });
    });
}

// Función para navegación suave
function smoothScrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth' 
        });
    }
}

// Función para efectos de scroll en la navegación
function setupNavigationEffects() {
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            nav.classList.add('bg-opacity-95');
            nav.classList.remove('bg-opacity-90');
        } else {
            nav.classList.add('bg-opacity-90');
            nav.classList.remove('bg-opacity-95');
        }
    });
}

// Función para animaciones de entrada
function setupEntryAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observar tarjetas y videos
    const cards = document.querySelectorAll('.card');
    const videos = document.querySelectorAll('.video-container');
    
    cards.forEach(card => observer.observe(card));
    videos.forEach(video => observer.observe(video));
}

// Función para validar formularios (para usar en páginas futuras)
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'Este campo es obligatorio');
            isValid = false;
        } else {
            clearError(input);
        }
        
        // Validación específica para email
        if (input.type === 'email' && input.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                showError(input, 'Por favor ingresa un email válido');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Funciones auxiliares para manejo de errores en formularios
function showError(input, message) {
    clearError(input);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message text-red-500 text-sm mt-1';
    errorDiv.textContent = message;
    
    input.classList.add('border-red-500');
    input.parentNode.appendChild(errorDiv);
}

function clearError(input) {
    const errorMessage = input.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
    input.classList.remove('border-red-500');
}

// Función para mejorar accesibilidad
function setupAccessibility() {
    // Agregar eventos de teclado para las tarjetas
    const cards = document.querySelectorAll('.card');
    
    cards.forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-expanded', 'false');
        
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                expandCard(index + 1);
                
                // Actualizar aria-expanded
                const isExpanded = expandedCard === (index + 1);
                this.setAttribute('aria-expanded', isExpanded.toString());
            }
        });
    });
}

// Función principal que se ejecuta cuando se carga el DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('MTB Components - Página cargada correctamente');
    
    // Inicializar todas las funcionalidades
    setupVideoControls();
    setupNavigationEffects();
    setupEntryAnimations();
    setupAccessibility();
    
    // Mensaje de bienvenida en consola
    console.log('%c¡Bienvenido a MTB Components! 🚵‍♂️', 
        'color: #FF7F50; font-size: 16px; font-weight: bold;');
    
    // Agregar estilos CSS dinámicos para las animaciones
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
            animation: fadeIn 0.8s ease-out forwards;
        }
        
        .card {
            transition: all 0.3s ease;
        }
        
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        
        .video-container:hover {
            transform: translateY(-3px);
            transition: transform 0.3s ease;
        }
        
        /* Personalización de controles de video */
        video::-webkit-media-controls-download-button {
            display: none;
        }
        
        video::-webkit-media-controls-enclosure {
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
});

// Función para manejar errores de carga de medios
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO') {
        console.warn(`Error al cargar ${e.target.tagName.toLowerCase()}: ${e.target.src}`);
        
        if (e.target.tagName === 'IMG') {
            e.target.style.display = 'none';
            const placeholder = document.createElement('div');
            placeholder.className = 'w-full h-full bg-gray-300 flex items-center justify-center text-gray-600';
            placeholder.innerHTML = '<span>🏔️ Imagen MTB</span>';
            e.target.parentNode.insertBefore(placeholder, e.target);
        }
    }
}, true);