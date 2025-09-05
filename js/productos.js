// JavaScript para la página de productos - MTB Components
// Funcionalidades de filtrado y navegación

// Variables globales
let categoryListVisible = false;
let currentFilter = 'all';

// Función para mostrar/ocultar lista de categorías
function toggleCategories() {
    const categoryList = document.getElementById('categoryList');
    const categoryArrow = document.getElementById('categoryArrow');
    
    if (categoryListVisible) {
        // Ocultar lista
        categoryList.classList.add('hidden');
        categoryArrow.style.transform = 'rotate(0deg)';
        categoryListVisible = false;
    } else {
        // Mostrar lista
        categoryList.classList.remove('hidden');
        categoryArrow.style.transform = 'rotate(180deg)';
        categoryListVisible = true;
    }
}

// Función para filtrar productos por categoría
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    const selectedCategoryElement = document.getElementById('selectedCategory');
    
    // Actualizar texto del botón
    const categoryNames = {
        'all': 'Todas las Categorías',
        'cascos': 'Cascos',
        'pedales': 'Pedales',
        'cadenas': 'Cadenas',
        'mazas': 'Mazas/Bujes',
        'neumaticos': 'Neumáticos',
        'frenos': 'Frenos',
        'cambios': 'Cambios/Desviadores',
        'bielas': 'Bielas/Platos',
        'manillares': 'Manillares',
        'suspensiones': 'Suspensiones',
        'horquillas': 'Horquillas'
    };
    
    selectedCategoryElement.textContent = categoryNames[category] || 'Todas las Categorías';
    
    // Filtrar productos con animación
    productCards.forEach((card, index) => {
        if (category === 'all' || card.dataset.category === category) {
            // Mostrar producto con animación
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50); // Animación escalonada
        } else {
            // Ocultar producto
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
    
    // Cerrar lista de categorías
    toggleCategories();
    
    // Actualizar filtro actual
    currentFilter = category;
    
    // Scroll suave hacia los productos
    document.getElementById('productsGrid').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Función para cerrar la lista al hacer clic fuera
function setupClickOutside() {
    document.addEventListener('click', function(event) {
        const categoryButton = document.getElementById('categoryButton');
        const categoryList = document.getElementById('categoryList');
        
        if (!categoryButton.contains(event.target) && 
            !categoryList.contains(event.target) && 
            categoryListVisible) {
            toggleCategories();
        }
    });
}

// Función para animaciones de entrada de productos
function setupProductAnimations() {
    const productCards = document.querySelectorAll('.product-card');
    
    // Observer para animaciones al hacer scroll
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
    
    // Configurar productos para animación inicial
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        
        // Animación escalonada inicial
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
        
        // Observar para animaciones futuras
        observer.observe(card);
    });
}

// Función para efectos hover mejorados
function setupHoverEffects() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (this.style.opacity !== '0') {
                this.style.transform = 'translateY(-8px) scale(1.02)';
                this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (this.style.opacity !== '0') {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '';
            }
        });
    });
}

// Función para mostrar información adicional del producto (futuro)
function showProductDetails(productId) {
    // Esta función se puede expandir más adelante para mostrar más detalles
    console.log(`Mostrando detalles del producto ${productId}`);
    
    // Aquí se podría implementar un modal o redirección
    // Por ahora solo registra en consola
}

// Función para manejar errores de carga de imágenes
function setupImageErrorHandling() {
    const productImages = document.querySelectorAll('.product-card img');
    
    productImages.forEach(img => {
        img.addEventListener('error', function() {
            // Reemplazar con placeholder si la imagen falla
            const placeholder = document.createElement('div');
            placeholder.className = 'w-full h-48 bg-gray-200 flex items-center justify-center';
            placeholder.innerHTML = '<span class="text-4xl text-gray-400">📦</span>';
            
            this.parentNode.replaceChild(placeholder, this);
        });
    });
}

// Función para contar productos por categoría
function getProductCount(category) {
    if (category === 'all') {
        return document.querySelectorAll('.product-card').length;
    }
    return document.querySelectorAll(`.product-card[data-category="${category}"]`).length;
}

// Función para mostrar contador de productos
function showProductCount() {
    const totalProducts = getProductCount('all');
    const visibleProducts = document.querySelectorAll('.product-card[style*="opacity: 1"], .product-card:not([style*="opacity"])').length;
    
    console.log(`Mostrando ${visibleProducts} de ${totalProducts} productos`);
}

// Función principal que se ejecuta al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('MTB Components - Página de productos cargada');
    
    // Inicializar todas las funcionalidades
    setupClickOutside();
    setupProductAnimations();
    setupHoverEffects();
    setupImageErrorHandling();
    
    // Configurar navegación suave para enlaces
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Mensaje en consola
    console.log('%cProductos MTB Components cargados correctamente! 🚵‍♂️', 
        'color: #32CD32; font-size: 14px; font-weight: bold;');
        
    // Mostrar contador inicial
    setTimeout(showProductCount, 1000);
});

// Función para navegación responsive
function setupResponsiveNavigation() {
    window.addEventListener('resize', function() {
        if (window.innerWidth < 768) {
            // Ajustes para móvil si es necesario
            const productGrid = document.getElementById('productsGrid');
            productGrid.className = productGrid.className.replace('xl:grid-cols-5', 'xl:grid-cols-3');
        }
    });
}

// Función para lazy loading de imágenes (si se implementan imágenes reales)
function setupLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Event listeners adicionales
window.addEventListener('load', function() {
    // Configuraciones que necesitan que todo esté cargado
    setupResponsiveNavigation();
    setupLazyLoading();
});