// admin.js - Con soporte para imágenes simple

// Variables simples
let productos = [];
let mensajes = [];

// Cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Admin cargado');
    cargarDatos();
    mostrarProductos();
    mostrarMensajes();
});

// Cargar datos del localStorage
function cargarDatos() {
    // Cargar productos
    const productosGuardados = localStorage.getItem('products');
    if (productosGuardados) {
        productos = JSON.parse(productosGuardados);
    } else {
        productos = [];
    }
    
    // Cargar mensajes de contacto
    const mensajesGuardados = localStorage.getItem('contactMessages');
    if (mensajesGuardados) {
        mensajes = JSON.parse(mensajesGuardados);
    } else {
        mensajes = [];
    }
    
    console.log('Productos cargados:', productos.length);
    console.log('Mensajes cargados:', mensajes.length);
}

// Guardar productos
function guardarProductos() {
    localStorage.setItem('products', JSON.stringify(productos));
}

// FUNCIÓN PARA EL FORMULARIO CON IMÁGENES
function addProduct(event) {
    event.preventDefault();
    
    // Obtener datos del formulario
    const nombre = document.getElementById('productName').value;
    const precio = document.getElementById('productPrice').value;
    const categoria = document.getElementById('productCategory').value;
    const imagenFile = document.getElementById('productImage').files[0];
    
    // Validar campos básicos
    if (!nombre || !precio || !categoria) {
        alert('Por favor llena todos los campos obligatorios');
        return;
    }
    
    // Crear producto base
    const nuevoProducto = {
        id: Date.now().toString(),
        name: nombre,
        price: parseInt(precio),
        category: categoria,
        image: null // Por defecto sin imagen
    };
    
    // Si hay imagen, convertirla a base64
    if (imagenFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Guardar imagen como base64
            nuevoProducto.image = e.target.result;
            
            // Agregar y guardar producto
            productos.push(nuevoProducto);
            guardarProductos();
            
            // Limpiar formulario
            event.target.reset();
            document.getElementById('imagePreview').classList.add('hidden');
            
            // Actualizar lista
            mostrarProductos();
            
            alert('Producto agregado correctamente con imagen');
        };
        reader.readAsDataURL(imagenFile);
    } else {
        // Sin imagen
        productos.push(nuevoProducto);
        guardarProductos();
        
        // Limpiar formulario
        event.target.reset();
        
        // Actualizar lista
        mostrarProductos();
        
        alert('Producto agregado correctamente sin imagen');
    }
}

// Mostrar productos con imágenes
function mostrarProductos() {
    const container = document.getElementById('productsList');
    
    if (!container) {
        console.log('No se encontró productsList');
        return;
    }
    
    if (productos.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">No hay productos agregados</p>';
        return;
    }
    
    let html = '';
    productos.forEach(function(producto) {
        html += `
            <div class="p-3 border rounded-lg bg-gray-50">
                <div class="flex justify-between items-start">
                    <div class="flex space-x-3">
                        <div class="flex-shrink-0">
                            ${producto.image ? 
                                `<img src="${producto.image}" alt="${producto.name}" class="w-16 h-16 object-cover rounded border">` :
                                `<div class="w-16 h-16 bg-gray-200 rounded border flex items-center justify-center text-2xl">${getCategoryEmoji(producto.category)}</div>`
                            }
                        </div>
                        <div>
                            <h4 class="font-semibold">${producto.name}</h4>
                            <p class="text-sm text-gray-600">Precio: $${producto.price.toLocaleString()}</p>
                            <p class="text-sm text-gray-600">Categoría: ${producto.category}</p>
                            <p class="text-xs text-gray-500">${producto.image ? 'Con imagen' : 'Sin imagen'}</p>
                        </div>
                    </div>
                    <button onclick="eliminarProducto('${producto.id}')" 
                            class="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600">
                        Eliminar
                    </button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Obtener emoji por categoría
function getCategoryEmoji(category) {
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
    return emojis[category] || '🔧';
}

// Eliminar producto
function eliminarProducto(id) {
    if (confirm('¿Eliminar este producto?')) {
        productos = productos.filter(function(producto) {
            return producto.id !== id;
        });
        
        guardarProductos();
        mostrarProductos();
        alert('Producto eliminado');
    }
}

// Mostrar mensajes de contacto
function mostrarMensajes() {
    const container = document.getElementById('messagesList');
    
    if (!container) {
        console.log('No se encontró messagesList');
        return;
    }
    
    if (mensajes.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-4">No hay mensajes de contacto</p>';
        return;
    }
    
    let html = '';
    mensajes.forEach(function(mensaje) {
        html += `
            <div class="p-4 border rounded-lg bg-gray-50">
                <div class="flex justify-between items-start mb-2">
                    <h4 class="font-semibold">${mensaje.name}</h4>
                    <span class="text-sm text-gray-500">${mensaje.date} - ${mensaje.time}</span>
                </div>
                <p class="text-sm text-gray-600 mb-1">Email: ${mensaje.email}</p>
                ${mensaje.phone ? `<p class="text-sm text-gray-600 mb-1">Teléfono: ${mensaje.phone}</p>` : ''}
                <p class="text-sm text-gray-600 mb-2">Tipo: ${mensaje.subject}</p>
                <div class="bg-white p-2 rounded border">
                    <p class="text-sm">${mensaje.message}</p>
                </div>
                <button onclick="eliminarMensaje('${mensaje.id}')" 
                        class="mt-2 bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">
                    Eliminar Mensaje
                </button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Eliminar mensaje
function eliminarMensaje(id) {
    if (confirm('¿Eliminar este mensaje?')) {
        mensajes = mensajes.filter(function(mensaje) {
            return mensaje.id !== id;
        });
        
        localStorage.setItem('contactMessages', JSON.stringify(mensajes));
        mostrarMensajes();
        alert('Mensaje eliminado');
    }
}

// Funciones para las pestañas
function showTab(tab) {
    document.getElementById('productsSection').classList.add('hidden');
    document.getElementById('messagesSection').classList.add('hidden');
    
    document.getElementById('productsTab').classList.remove('bg-red-500', 'text-white');
    document.getElementById('productsTab').classList.add('text-gray-600', 'hover:text-red-600');
    document.getElementById('messagesTab').classList.remove('bg-red-500', 'text-white');
    document.getElementById('messagesTab').classList.add('text-gray-600', 'hover:text-red-600');
    
    if (tab === 'products') {
        document.getElementById('productsSection').classList.remove('hidden');
        document.getElementById('productsTab').classList.add('bg-red-500', 'text-white');
        document.getElementById('productsTab').classList.remove('text-gray-600', 'hover:text-red-600');
        mostrarProductos();
    } else if (tab === 'messages') {
        document.getElementById('messagesSection').classList.remove('hidden');
        document.getElementById('messagesTab').classList.add('bg-red-500', 'text-white');
        document.getElementById('messagesTab').classList.remove('text-gray-600', 'hover:text-red-600');
        mostrarMensajes();
    }
}

// Función loadProducts que el HTML espera
function loadProducts() {
    cargarDatos();
    mostrarProductos();
}

// Función logout que el HTML espera
function logout() {
    if (confirm('¿Cerrar sesión?')) {
        localStorage.removeItem('currentUser');
        window.location.href = '../index.html';
    }
}

// Hacer funciones globales
window.addProduct = addProduct;
window.eliminarProducto = eliminarProducto;
window.eliminarMensaje = eliminarMensaje;
window.showTab = showTab;
window.loadProducts = loadProducts;
window.logout = logout;