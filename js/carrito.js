// Sistema de Carrito Básico - MTB Components

// Función para obtener el carrito desde localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Función para guardar el carrito
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Función para agregar producto al carrito
function addToCart(product) {
    const user = getCurrentUser();
    if (!user) {
        alert('Debes iniciar sesión para agregar productos');
        window.location.href = 'auth.html';
        return;
    }

    const cart = getCart();
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    saveCart(cart);
    alert('Producto agregado al carrito!');
}

// Función para actualizar contador del carrito
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

// Función para mostrar el carrito
function displayCart() {
    const cart = getCart();
    const cartContainer = document.getElementById('cartItems');
    const totalElement = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p class="text-center text-gray-500">Tu carrito está vacío</p>';
        totalElement.textContent = '$0';
        return;
    }
    
    let total = 0;
    cartContainer.innerHTML = '';
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'bg-white p-4 rounded-lg shadow flex justify-between items-center';
        itemDiv.innerHTML = `
            <div>
                <h3 class="font-semibold">${item.name}</h3>
                <p class="text-gray-600">$${item.price.toLocaleString()} c/u</p>
            </div>
            <div class="flex items-center space-x-2">
                <button onclick="changeQuantity('${item.id}', -1)" class="bg-red-500 text-white px-2 py-1 rounded">-</button>
                <span class="font-semibold">${item.quantity}</span>
                <button onclick="changeQuantity('${item.id}', 1)" class="bg-green-500 text-white px-2 py-1 rounded">+</button>
                <button onclick="removeFromCart('${item.id}')" class="bg-red-600 text-white px-3 py-1 rounded ml-4">Eliminar</button>
            </div>
        `;
        cartContainer.appendChild(itemDiv);
    });
    
    totalElement.textContent = `$${total.toLocaleString()}`;
}

// Función para cambiar cantidad de un producto
function changeQuantity(productId, change) {
    const cart = getCart();
    const product = cart.find(item => item.id === productId);
    
    if (product) {
        product.quantity += change;
        if (product.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart(cart);
            displayCart();
        }
    }
}

// Función para eliminar producto del carrito
function removeFromCart(productId) {
    const cart = getCart();
    const newCart = cart.filter(item => item.id !== productId);
    saveCart(newCart);
    displayCart();
}

// Función para procesar compra
function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const user = getCurrentUser();
    alert(`Gracias ${user.name}! Tu pedido ha sido procesado.`);
    
    // Limpiar carrito después de compra
    localStorage.removeItem('cart');
    displayCart();
    updateCartCount();
}

// Función para obtener usuario actual
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}