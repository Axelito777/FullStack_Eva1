// productos.js - Con soporte para imágenes

let categoryListVisible = false;

// Cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cargando productos dinámicos...');
    
    // Cargar productos dinámicos
    loadDynamicProducts();
    
    // Configurar funciones
    setupClickOutside();
    showProductCount(getTotalProducts(), 'Todas las Categorías');
    
    console.log('Productos listos');
});

// Obtener productos desde localStorage
function getProducts() {
    const products = localStorage.getItem('products');
    if (products) {
        return JSON.parse(products);
    }
    
    // Si no hay productos, crear algunos por defecto
    const defaultProducts = [
        { id: '1', name: 'Casco MTB Pro', price: 89990, category: 'cascos' },
        { id: '2', name: 'Pedales Shimano', price: 129990, category: 'pedales' },
        { id: '3', name: 'Cadena SRAM', price: 45990, category: 'cadenas' },
        { id: '4', name: 'Frenos Shimano XT', price: 159990, category: 'frenos' }
    ];
    
    // Guardar productos por defecto
    localStorage.setItem('products', JSON.stringify(defaultProducts));
    return defaultProducts;
}

// Cargar productos dinámicos en el HTML
function loadDynamicProducts() {
    const products = getProducts();
    const container = document.getElementById('productsGrid');
    
    if (!container) {
        console.log('No se encontró el contenedor de productos');
        return;
    }
    
    // Limpiar productos existentes (los hardcodeados)
    container.innerHTML = '';
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <p class="text-white text-xl">No hay productos disponibles</p>
                <p class="text-white/80">Los productos agregados desde el admin aparecerán aquí</p>
            </div>
        `;
        return;
    }
    
    // Crear cada producto
    products.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        container.appendChild(productCard);
    });
    
    console.log(`${products.length} productos cargados dinámicamente`);
}

// Crear una tarjeta de producto CON SOPORTE PARA IMÁGENES
function createProductCard(product, index) {
    const article = document.createElement('article');
    article.className = 'product-card bg-white/90 backdrop-blur-sm rounded-2xl border-4 border-green-400 shadow-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300';
    article.setAttribute('data-category', product.category);
    
    // Emojis por categoría
    const emojis = {
        'cascos': '🪖',
        'pedales': '🦶', 
        'cadenas': '⛓️',
        'frenos': '🛑',
        'neumaticos': '🛞',
        'mazas': '⚙️',
        'cambios': '🔧',
        'bielas': '⚙️',
        'manillares': '🚴',
        'suspensiones': '🔩',
        'horquillas': '🔱'
    };
    
    const emoji = emojis[product.category] || '🔧';
    
    // CREAR CONTENIDO DE IMAGEN
    let imageContent;
    if (product.image) {
        // Si tiene imagen guardada, usarla
        imageContent = `<img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">`;
    } else {
        // Si no tiene imagen, usar emoji
        imageContent = `
            <div class="w-full h-48 bg-gray-200 flex items-center justify-center">
                <span class="text-4xl">${emoji}</span>
            </div>
        `;
    }
    
    article.innerHTML = `
        <div class="relative">
            ${imageContent}
        </div>
        <div class="p-4">
            <h3 class="font-bold text-gray-800 mb-2">${product.name}</h3>
            <div class="flex items-center mb-2">
                <div class="flex text-yellow-400">
                    ⭐⭐⭐⭐⭐
                </div>
                <span class="text-gray-600 text-sm ml-2">(4.8)</span>
            </div>
            <p class="text-orange-600 font-bold text-lg">$${product.price.toLocaleString()}</p>
        </div>
        <div class="px-4 pb-4">
            <button 
                onclick="addToCart({id: '${product.id}', name: '${product.name}', price: ${product.price}})"
                class="cart-button w-full bg-green-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
            >
                Agregar al Carrito
            </button>
        </div>
    `;
    
    return article;
}

// Contar productos totales
function getTotalProducts() {
    return getProducts().length;
}

// RESTO DE FUNCIONES SIN CAMBIOS

// Mostrar/ocultar categorías
function toggleCategories() {
    const categoryList = document.getElementById('categoryList');
    const categoryArrow = document.getElementById('categoryArrow');
    
    categoryListVisible = !categoryListVisible;
    
    if (categoryListVisible) {
        categoryList.classList.remove('hidden');
        categoryArrow.style.transform = 'rotate(180deg)';
    } else {
        categoryList.classList.add('hidden');
        categoryArrow.style.transform = 'rotate(0deg)';
    }
}

// Filtrar productos por categoría
function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    const selectedCategory = document.getElementById('selectedCategory');
    
    // Nombres de las categorías
    const categoryNames = {
        'all': 'Todas las Categorías',
        'cascos': 'Cascos',
        'pedales': 'Pedales', 
        'cadenas': 'Cadenas',
        'frenos': 'Frenos',
        'neumaticos': 'Neumáticos',
        'mazas': 'Mazas/Bujes',
        'cambios': 'Cambios/Desviadores',
        'bielas': 'Bielas/Platos',
        'manillares': 'Manillares',
        'suspensiones': 'Suspensiones',
        'horquillas': 'Horquillas'
    };
    
    // Cambiar texto del botón
    selectedCategory.textContent = categoryNames[category] || 'Todas las Categorías';
    
    // Mostrar/ocultar productos
    let visibleCount = 0;
    productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Mostrar contador
    showProductCount(visibleCount, categoryNames[category]);
    
    // Cerrar lista de categorías
    if (categoryListVisible) {
        toggleCategories();
    }
}

// Mostrar contador de productos
function showProductCount(count, categoryName) {
    let counterDiv = document.getElementById('productCounter');
    
    if (!counterDiv) {
        counterDiv = document.createElement('div');
        counterDiv.id = 'productCounter';
        counterDiv.className = 'text-center mb-6 p-3 bg-white/80 rounded-lg';
        
        const productsGrid = document.getElementById('productsGrid');
        productsGrid.parentNode.insertBefore(counterDiv, productsGrid);
    }
    
    if (count === 0) {
        counterDiv.innerHTML = `
            <p class="text-gray-600">
                No hay productos en "${categoryName}"
            </p>
            <button onclick="filterProducts('all')" class="mt-2 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
                Ver Todos los Productos
            </button>
        `;
    } else {
        counterDiv.innerHTML = `
            <p class="text-gray-700">
                Mostrando ${count} producto${count !== 1 ? 's' : ''} ${categoryName ? 'en ' + categoryName : ''}
            </p>
        `;
    }
}

// FUNCIONES DE CARRITO (sin cambios)

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
    const user = getCurrentUser();
    if (!user) {
        if (confirm('Debes iniciar sesión para comprar. ¿Ir al login?')) {
            window.location.href = 'auth.html';
        }
        return;
    }

    const cart = getCart();
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
        showNotification(`Se agregó otra unidad de ${product.name}`);
    } else {
        cart.push({ ...product, quantity: 1 });
        showNotification(`${product.name} agregado al carrito`);
    }
    
    saveCart(cart);
}

function showNotification(message) {
    const existing = document.querySelector('.product-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'product-notification fixed bottom-4 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 2500);
}

// Cerrar categorías al hacer click fuera
function setupClickOutside() {
    document.addEventListener('click', function(event) {
        const categoryButton = document.getElementById('categoryButton');
        const categoryList = document.getElementById('categoryList');
        
        if (categoryButton && categoryList && categoryListVisible) {
            if (!categoryButton.contains(event.target) && !categoryList.contains(event.target)) {
                toggleCategories();
            }
        }
    });
}

// Hacer funciones globales
window.toggleCategories = toggleCategories;
window.filterProducts = filterProducts;
window.addToCart = addToCart;