// contacto.js - MTB Components - ARREGLADO Y SIMPLIFICADO

// Función principal para manejar el envío del formulario
function handleContactSubmit(event) {
    event.preventDefault();
    
    // Obtener datos del formulario
    const formData = new FormData(event.target);
    
    // Validar los campos principales
    if (!validateForm(event.target)) {
        return; // Si hay errores, no continuar
    }
    
    // ARREGLO PRINCIPAL: Guardar mensaje con el nombre correcto
    const message = {
        id: Date.now().toString(),
        name: formData.get('nombre'),
        email: formData.get('email'),
        phone: formData.get('telefono') || '',
        subject: formData.get('tipoConsulta') || 'General',
        message: formData.get('mensaje'),
        date: new Date().toLocaleDateString('es-CL'),
        time: new Date().toLocaleTimeString('es-CL'),
        status: 'nuevo'
    };
    
    // IMPORTANTE: Usar el mismo nombre que busca el admin
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    messages.push(message);
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    
    // Mostrar mensaje de éxito
    showSuccessMessage();
    
    // Limpiar formulario
    event.target.reset();
    clearErrors();
    
    console.log('Mensaje guardado correctamente:', message);
}

// Validar formulario completo
function validateForm(form) {
    let isValid = true;
    const formData = new FormData(form);
    
    clearErrors();
    
    // Validar campos básicos
    if (!validateNombre(formData.get('nombre'))) isValid = false;
    if (!validateEmail(formData.get('email'))) isValid = false;
    if (!validateMensaje(formData.get('mensaje'))) isValid = false;
    if (!validateTerminos(formData.get('aceptarTerminos'))) isValid = false;
    
    return isValid;
}

// Validaciones individuales (simplificadas)
function validateNombre(nombre) {
    if (!nombre || nombre.trim().length < 2) {
        showError('nombre', 'El nombre debe tener al menos 2 caracteres');
        return false;
    }
    return true;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        showError('email', 'Ingresa un email válido');
        return false;
    }
    return true;
}

function validateMensaje(mensaje) {
    if (!mensaje || mensaje.trim().length < 10) {
        showError('mensaje', 'El mensaje debe tener al menos 10 caracteres');
        return false;
    }
    return true;
}

function validateTerminos(terminos) {
    if (!terminos) {
        showError('aceptarTerminos', 'Debes aceptar los términos');
        return false;
    }
    return true;
}

// Mostrar errores
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    // Buscar contenedor de error o crearlo
    let errorDiv = field.parentElement.querySelector('.error-message');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message text-red-600 text-sm mt-1';
        field.parentElement.appendChild(errorDiv);
    }
    
    errorDiv.textContent = message;
    field.classList.add('border-red-500');
}

// Limpiar errores
function clearErrors() {
    document.querySelectorAll('.error-message').forEach(error => error.remove());
    document.querySelectorAll('input, textarea, select').forEach(field => {
        field.classList.remove('border-red-500');
    });
}

// Mensaje de éxito
function showSuccessMessage() {
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50';
    notification.innerHTML = `
        <div class="flex items-center">
            <span class="mr-2">✅</span>
            <div>
                <p class="font-bold">¡Mensaje enviado!</p>
                <p class="text-sm">Te responderemos pronto</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Quitar después de 4 segundos
    setTimeout(() => {
        notification.remove();
    }, 4000);
}

// FUNCIÓN PARA CONTAR CARACTERES (opcional)
function updateCharCount() {
    const textarea = document.getElementById('mensaje');
    const counter = document.getElementById('charCount');
    
    if (textarea && counter) {
        counter.textContent = textarea.value.length;
    }
}

// FUNCIÓN PARA RESETEAR FORMULARIO
function resetForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.reset();
        clearErrors();
    }
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema de contacto cargado');
    
    // Conectar el formulario
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Contador de caracteres
    const textarea = document.getElementById('mensaje');
    if (textarea) {
        textarea.addEventListener('input', updateCharCount);
    }
    
    // Hacer funciones globales para los botones HTML
    window.resetForm = resetForm;
    
    console.log('Contacto listo');
});