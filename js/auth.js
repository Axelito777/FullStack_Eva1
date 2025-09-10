// auth.js - Sistema de Autenticación MTB Components - CORREGIDO CON REDIRECCIÓN

// Función para cambiar entre login y registro
function switchTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    
    if (tab === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        loginTab.className = 'flex-1 py-4 px-6 text-center font-semibold bg-white text-orange-600 border-b-2 border-orange-500';
        registerTab.className = 'flex-1 py-4 px-6 text-center font-semibold text-gray-600 hover:text-orange-600';
    } else {
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
        registerTab.className = 'flex-1 py-4 px-6 text-center font-semibold bg-white text-green-600 border-b-2 border-green-500';
        loginTab.className = 'flex-1 py-4 px-6 text-center font-semibold text-gray-600 hover:text-green-600';
    }
}

// Función para datos de prueba
function fillLogin(email, password) {
    document.getElementById('loginEmail').value = email;
    document.getElementById('loginPassword').value = password;
}

// Función para notificaciones
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `p-4 rounded-lg text-white ${type === 'error' ? 'bg-red-500' : 'bg-green-500'}`;
    notification.textContent = message;
    
    const container = document.getElementById('notifications') || document.body;
    container.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

// FUNCIÓN DE LOGIN CORREGIDA - AHORA CON REDIRECCIÓN
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Validar campos vacíos
    if (!email || !password) {
        showNotification('Por favor, completa todos los campos', 'error');
        return;
    }
    
    // Usuarios por defecto
    const defaultUsers = [
        { email: 'usuario@test.com', password: '123456', name: 'Usuario Test', role: 'user' },
        { email: 'admin@mtbcomponents.cl', password: 'admin123', name: 'Administrador', role: 'admin' }
    ];
    
    // Obtener usuarios guardados del localStorage
    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Combinar usuarios por defecto con usuarios registrados
    const allUsers = [...defaultUsers, ...savedUsers];
    
    // Buscar usuario
    const user = allUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Guardar sesión actual
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification(`¡Bienvenido, ${user.name}!`, 'success');
        
        // Cambiar el botón para mostrar éxito
        const loginButton = document.querySelector('button[type="submit"]');
        loginButton.textContent = 'Redirigiendo...';
        loginButton.disabled = true;
        loginButton.className = loginButton.className.replace('bg-orange-500', 'bg-green-500');
        
        // REDIRECCIÓN DESPUÉS DE 2 SEGUNDOS
        setTimeout(() => {
            if (user.role === 'admin') {
                // Si es admin, ir al panel de administración
                window.location.href = '../pages/admin.html';
            } else {
                // Si es usuario normal, ir al index principal
                window.location.href = '../index.html';
            }
        }, 2000);
        
    } else {
        showNotification('Email o contraseña incorrectos', 'error');
    }
}

// FUNCIÓN DE REGISTRO CORREGIDA - TAMBIÉN CON REDIRECCIÓN
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    // Validar campos vacíos
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Por favor, completa todos los campos', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Las contraseñas no coinciden', 'error');
        return;
    }
    
    // Verificar si el email ya existe
    const savedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const defaultEmails = ['usuario@test.com', 'admin@mtbcomponents.cl'];
    
    if (savedUsers.find(u => u.email === email) || defaultEmails.includes(email)) {
        showNotification('Este email ya está registrado', 'error');
        return;
    }
    
    const newUser = {
        name: name,
        email: email,
        password: password,
        role: 'user'
    };
    
    // Guardar en lista de usuarios registrados
    savedUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(savedUsers));
    
    // También establecer como usuario actual
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    showNotification('¡Cuenta creada exitosamente!', 'success');
    
    // Cambiar el botón para mostrar éxito
    const registerButton = document.querySelector('#registerForm button[type="submit"]');
    registerButton.textContent = 'Redirigiendo...';
    registerButton.disabled = true;
    registerButton.className = registerButton.className.replace('bg-green-500', 'bg-blue-500');
    
    // REDIRECCIÓN DESPUÉS DE 2 SEGUNDOS
    setTimeout(() => {
        // Los usuarios registrados van al index principal
        window.location.href = '../index.html';
    }, 2000);
}

// Verificar si ya hay sesión iniciada
function checkExistingSession() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (user) {
        // Crear contenedor si no existe
        let userInfoDiv = document.getElementById('userInfo');
        if (!userInfoDiv) {
            userInfoDiv = document.createElement('div');
            userInfoDiv.id = 'userInfo';
            document.querySelector('main').prepend(userInfoDiv);
        }
        
        userInfoDiv.innerHTML = `
            <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                <p>Ya tienes una sesión activa como: <strong>${user.name}</strong> (${user.role})</p>
                <div class="mt-2 space-x-4">
                    ${user.role === 'admin' ? 
                        '<a href="../pages/admin.html" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Panel Admin</a>' : 
                        ''
                    }
                    <a href="../index.html" class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                        Ir al Inicio
                    </a>
                    <button onclick="logout()" class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                        Cerrar Sesión
                    </button>
                </div>
            </div>
        `;
    }
}

// Función para cerrar sesión
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('cart');
    showNotification('Sesión cerrada correctamente', 'success');
    setTimeout(() => {
        location.reload();
    }, 1500);
}

// Función para verificar autenticación en páginas protegidas
function requireAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!user) {
        alert('Debes iniciar sesión para acceder a esta página');
        window.location.href = '../pages/auth.html';
        return false;
    }
    return user;
}

// Función para verificar si es admin
function requireAdmin() {
    const user = requireAuth();
    if (user && user.role !== 'admin') {
        alert('No tienes permisos de administrador');
        window.location.href = '../index.html';
        return false;
    }
    return user;
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema de autenticación cargado');
    checkExistingSession();
});