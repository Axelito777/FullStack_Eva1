// main.js - MTB Components - NAVEGACIÓN CORREGIDA
console.log('MTB Components iniciado');

// Función para obtener usuario actual
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

// Función para cerrar sesión
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('cart');
    alert('Sesión cerrada');
    // CORRECCIÓN: Verificar si estamos en index o en pages/
    if (window.location.pathname.includes('/pages/')) {
        window.location.href = 'auth.html'; // Ya estamos en pages/
    } else {
        window.location.href = 'pages/auth.html'; // Estamos en index
    }
}

// FUNCIÓN DE NAVEGACIÓN CORREGIDA
function updateNavigation() {
    const user = getCurrentUser();
    const navContainer = document.querySelector('nav .flex, nav .container > div');
    
    if (!navContainer) return;
    
    // CORRECCIÓN: Detectar si estamos en index.html o en pages/
    const isInPagesFolder = window.location.pathname.includes('/pages/');
    const homeLink = isInPagesFolder ? '../index.html' : 'index.html';
    const authLink = isInPagesFolder ? 'auth.html' : 'pages/auth.html';
    const productsLink = isInPagesFolder ? 'productos.html' : 'pages/productos.html';
    const contactLink = isInPagesFolder ? 'contacto.html' : 'pages/contacto.html';
    
    let navHTML = '';
    
    if (user) {
        navHTML = `
            <a href="${homeLink}" class="nav-link">Inicio</a>
            <a href="${productsLink}" class="nav-link">Productos</a>
            <a href="${contactLink}" class="nav-link">Contacto</a>
        `;
        
        // Botón de carrito solo si no es admin
        if (user.role !== 'admin') {
            const cart = getCart();
            const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
            navHTML += `
                <button onclick="toggleCart()" class="nav-link relative">
                    🛒 Carrito
                    ${itemCount > 0 ? `<span id="cartCount" class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-sm flex items-center justify-center">${itemCount}</span>` : ''}
                </button>
            `;
        }
        
        navHTML += `
            <div class="flex items-center space-x-4">
                <span class="text-white/80">Hola, ${user.name}</span>
                <button onclick="logout()" class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                    Salir
                </button>
            </div>
        `;
    } else {
        navHTML = `
            <a href="${homeLink}" class="nav-link">Inicio</a>
            <a href="${productsLink}" class="nav-link">Productos</a>
            <a href="${contactLink}" class="nav-link">Contacto</a>
            <a href="${authLink}" class="bg-white text-orange-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100">
                Iniciar Sesión
            </a>
        `;
    }
    
    navContainer.innerHTML = navHTML;
}

// Funciones del carrito
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = count;
        cartCountElement.style.display = count > 0 ? 'flex' : 'none';
    }
}

function addToCart(product) {
    const user = getCurrentUser();
    if (!user) {
        alert('Debes iniciar sesión para comprar');
        // CORRECCIÓN: Ruta correcta según ubicación
        const isInPagesFolder = window.location.pathname.includes('/pages/');
        window.location.href = isInPagesFolder ? 'auth.html' : 'pages/auth.html';
        return;
    }

    const cart = getCart();
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart(cart);
    showNotification('Producto agregado al carrito', 'success');
    updateNavigation();
}

function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
    updateNavigation();
    showCart();
}

function toggleCart() {
    const existingCart = document.getElementById('cartModal');
    if (existingCart) {
        existingCart.remove();
    } else {
        showCart();
    }
}

// CARRITO CORREGIDO CON MENSAJE DE CONFIRMACIÓN
function showCart() {
    const cart = getCart();
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const cartModal = document.createElement('div');
    cartModal.id = 'cartModal';
    cartModal.className = 'fixed top-0 right-0 w-96 h-full bg-white shadow-2xl z-50 overflow-y-auto';
    
    cartModal.innerHTML = `
        <div class="p-6">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold">Mi Carrito</h2>
                <button onclick="toggleCart()" class="text-2xl">&times;</button>
            </div>
            
            ${cart.length === 0 ? 
                '<p class="text-gray-500">El carrito está vacío</p>' :
                `<div class="space-y-4">
                    ${cart.map(item => `
                        <div class="border-b pb-4">
                            <h3 class="font-semibold">${item.name}</h3>
                            <p class="text-gray-600">$${item.price.toLocaleString()} x ${item.quantity}</p>
                            <button onclick="removeFromCart('${item.id}')" class="text-red-500 text-sm mt-2">
                                Eliminar
                            </button>
                        </div>
                    `).join('')}
                    
                    <div class="pt-4 border-t">
                        <p class="text-xl font-bold">Total: $${total.toLocaleString()}</p>
                        <button onclick="confirmarCompra()" class="w-full bg-green-500 text-white py-2 rounded-lg mt-4 hover:bg-green-600">
                            Confirmar Compra
                        </button>
                    </div>
                </div>`
            }
        </div>
    `;
    
    document.body.appendChild(cartModal);
}

// NUEVA FUNCIÓN: Confirmar compra con mensaje
function confirmarCompra() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('El carrito está vacío');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Mostrar mensaje de confirmación
    if (confirm(`¿Confirmar compra por $${total.toLocaleString()}?`)) {
        // Limpiar carrito
        localStorage.removeItem('cart');
        
        // Cerrar modal del carrito
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            cartModal.remove();
        }
        
        // Mostrar mensaje de éxito
        showNotification('¡Compra realizada con éxito! Gracias por tu compra.', 'success');
        
        // Actualizar navegación para quitar contador del carrito
        updateNavigation();
    }
}

// Función de notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg text-white z-50 ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 'bg-blue-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Funciones del index (expandir tarjetas)
let expandedCard = null;

function expandCard(cardNumber) {
    const cards = document.querySelectorAll('.card');
    const currentCard = cards[cardNumber - 1];
    const content = currentCard?.querySelector('.card-content');
    
    if (!content) return;
    
    if (expandedCard === cardNumber) {
        content.classList.add('hidden');
        currentCard.style.transform = 'scale(1)';
        expandedCard = null;
        return;
    }
    
    if (expandedCard !== null) {
        const prevCard = cards[expandedCard - 1];
        const prevContent = prevCard?.querySelector('.card-content');
        if (prevContent) {
            prevContent.classList.add('hidden');
            prevCard.style.transform = 'scale(1)';
        }
    }
    
    content.classList.remove('hidden');
    currentCard.style.transform = 'scale(1.05)';
    currentCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    expandedCard = cardNumber;
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada');
    
    updateNavigation();
    
    // Estilos CSS
    const style = document.createElement('style');
    style.textContent = `
        .nav-link {
            color: white;
            font-weight: 600;
            font-size: 1.125rem;
            padding: 0.5rem 1.5rem;
            border-radius: 0.5rem;
            transition: all 0.3s;
            text-decoration: none;
        }
        .nav-link:hover {
            background-color: rgba(255,255,255,0.1);
            color: #bbf7d0;
        }
        .card {
            transition: all 0.3s ease;
        }
        .card:hover {
            transform: translateY(-5px);
        }
    `;
    document.head.appendChild(style);
    
    console.log('MTB Components listo');
});