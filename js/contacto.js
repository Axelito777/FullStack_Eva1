// JavaScript para formulario de contacto - MTB Components
// Validaciones personalizadas y mensajes de error específicos

// Variables globales
let formSubmitted = false;

// Función principal para validar todo el formulario
function validateForm(form) {
    let isValid = true;
    const formData = new FormData(form);
    
    // Limpiar errores previos
    clearAllErrors();
    
    // Validar cada campo
    isValid &= validateNombre(formData.get('nombre'));
    isValid &= validateEmail(formData.get('email'));
    isValid &= validateTelefono(formData.get('telefono'));
    isValid &= validateTipoConsulta(formData.get('tipoConsulta'));
    isValid &= validateMensaje(formData.get('mensaje'));
    isValid &= validateTerminos(formData.get('aceptarTerminos'));
    
    return Boolean(isValid);
}

// Validación del campo Nombre
function validateNombre(nombre) {
    const nombreField = document.getElementById('nombre');
    
    if (!nombre || nombre.trim() === '') {
        showError('nombre', '❌ El nombre es obligatorio', 'error');
        return false;
    }
    
    if (nombre.trim().length < 2) {
        showError('nombre', '❌ El nombre debe tener al menos 2 caracteres', 'error');
        return false;
    }
    
    if (nombre.trim().length > 50) {
        showError('nombre', '❌ El nombre no puede exceder 50 caracteres', 'error');
        return false;
    }
    
    // Validar que solo contenga letras, espacios y algunos caracteres especiales
    const nameRegex = /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s'-]+$/;
    if (!nameRegex.test(nombre.trim())) {
        showError('nombre', '❌ El nombre solo puede contener letras, espacios y guiones', 'error');
        return false;
    }
    
    // Validación exitosa
    showError('nombre', '✅ Nombre válido', 'success');
    return true;
}

// Validación del campo Email
function validateEmail(email) {
    const emailField = document.getElementById('email');
    
    if (!email || email.trim() === '') {
        showError('email', '❌ El email es obligatorio', 'error');
        return false;
    }
    
    // Regex más estricta para email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.trim())) {
        showError('email', '❌ Por favor ingresa un email válido (ejemplo: usuario@dominio.com)', 'error');
        showSuggestion('email');
        return false;
    }
    
    // Validar longitud
    if (email.trim().length > 100) {
        showError('email', '❌ El email no puede exceder 100 caracteres', 'error');
        return false;
    }
    
    // Sugerencias para emails comunes mal escritos
    const emailLower = email.toLowerCase();
    if (emailLower.includes('gmai.com') || emailLower.includes('gmial.com')) {
        showError('email', '💡 ¿Quisiste escribir @gmail.com?', 'warning');
        return false;
    }
    
    // Validación exitosa
    showError('email', '✅ Email válido', 'success');
    hideSuggestion('email');
    return true;
}

// Validación del campo Teléfono (opcional)
function validateTelefono(telefono) {
    // Si está vacío, es válido (campo opcional)
    if (!telefono || telefono.trim() === '') {
        showError('telefono', '💡 Campo opcional - puedes dejarlo vacío', 'info');
        return true;
    }
    
    // Limpiar el teléfono de espacios y caracteres especiales para validación
    const telefonoLimpio = telefono.replace(/[\s\-()]/g, '');
    
    // Validar formato chileno
    const telefonoRegex = /^(\+?56)?[9]\d{8}$/;
    if (!telefonoRegex.test(telefonoLimpio)) {
        showError('telefono', '❌ Formato inválido. Ejemplo: +56 9 1234 5678 o 9 1234 5678', 'error');
        return false;
    }
    
    // Validación exitosa
    showError('telefono', '✅ Teléfono válido', 'success');
    return true;
}

// Validación del campo Tipo de Consulta
function validateTipoConsulta(tipoConsulta) {
    if (!tipoConsulta || tipoConsulta === '') {
        showError('tipoConsulta', '❌ Por favor selecciona el tipo de consulta', 'error');
        return false;
    }
    
    // Validación exitosa
    showError('tipoConsulta', '✅ Tipo de consulta seleccionado', 'success');
    return true;
}

// Validación del campo Mensaje
function validateMensaje(mensaje) {
    if (!mensaje || mensaje.trim() === '') {
        showError('mensaje', '❌ El mensaje es obligatorio', 'error');
        return false;
    }
    
    if (mensaje.trim().length < 10) {
        showError('mensaje', '❌ El mensaje debe tener al menos 10 caracteres para poder ayudarte mejor', 'error');
        return false;
    }
    
    if (mensaje.trim().length > 1000) {
        showError('mensaje', '❌ El mensaje no puede exceder 1000 caracteres', 'error');
        return false;
    }
    
    // Validación exitosa
    showError('mensaje', '✅ Mensaje válido', 'success');
    return true;
}

// Validación del checkbox de términos
function validateTerminos(terminos) {
    if (!terminos) {
        showError('aceptarTerminos', '❌ Debes aceptar los términos y condiciones para continuar', 'error');
        return false;
    }
    
    // Validación exitosa
    showError('aceptarTerminos', '✅ Términos aceptados', 'success');
    return true;
}

// Función para mostrar errores/mensajes
function showError(fieldId, message, type = 'error') {
    const field = document.getElementById(fieldId);
    const errorContainer = field.closest('.form-group').querySelector('.error-container');
    
    // Limpiar mensaje anterior
    errorContainer.innerHTML = '';
    
    // Crear elemento de mensaje
    const messageElement = document.createElement('div');
    messageElement.className = `mt-2 p-2 rounded-lg text-sm font-medium ${getMessageClasses(type)}`;
    messageElement.textContent = message;
    
    // Agregar mensaje
    errorContainer.appendChild(messageElement);
    
    // Cambiar estilo del campo según el tipo
    field.className = field.className.replace(/border-(red|green|yellow|blue)-500/g, '');
    field.classList.add(`border-${getColorForType(type)}-500`);
    
    // Agregar animación
    messageElement.style.opacity = '0';
    messageElement.style.transform = 'translateY(-10px)';
    setTimeout(() => {
        messageElement.style.opacity = '1';
        messageElement.style.transform = 'translateY(0)';
        messageElement.style.transition = 'all 0.3s ease';
    }, 10);
}

// Función auxiliar para obtener clases CSS según el tipo de mensaje
function getMessageClasses(type) {
    const classes = {
        'error': 'bg-red-100 text-red-800 border border-red-300',
        'success': 'bg-green-100 text-green-800 border border-green-300',
        'warning': 'bg-yellow-100 text-yellow-800 border border-yellow-300',
        'info': 'bg-blue-100 text-blue-800 border border-blue-300'
    };
    return classes[type] || classes.error;
}

// Función auxiliar para obtener color según el tipo
function getColorForType(type) {
    const colors = {
        'error': 'red',
        'success': 'green',
        'warning': 'yellow',
        'info': 'blue'
    };
    return colors[type] || 'red';
}

// Función para limpiar todos los errores
function clearAllErrors() {
    const errorContainers = document.querySelectorAll('.error-container');
    const formFields = document.querySelectorAll('input, select, textarea');
    
    errorContainers.forEach(container => {
        container.innerHTML = '';
    });
    
    formFields.forEach(field => {
        field.className = field.className.replace(/border-(red|green|yellow|blue)-500/g, 'border-gray-300');
    });
}

// Función para mostrar sugerencia
function showSuggestion(fieldId) {
    const field = document.getElementById(fieldId);
    const suggestionContainer = field.closest('.form-group').querySelector('.suggestion-container');
    
    if (suggestionContainer) {
        suggestionContainer.classList.remove('hidden');
    }
}

// Función para ocultar sugerencia
function hideSuggestion(fieldId) {
    const field = document.getElementById(fieldId);
    const suggestionContainer = field.closest('.form-group').querySelector('.suggestion-container');
    
    if (suggestionContainer) {
        suggestionContainer.classList.add('hidden');
    }
}

// Función para resetear el formulario
function resetForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    // Confirmar antes de limpiar
    if (confirm('¿Estás seguro de que quieres limpiar todos los campos?')) {
        form.reset();
        clearAllErrors();
        successMessage.classList.add('hidden');
        updateCharCount();
        formSubmitted = false;
        
        // Mensaje de confirmación
        const resetMessage = document.createElement('div');
        resetMessage.className = 'mt-4 p-3 bg-blue-100 text-blue-800 rounded-lg text-center';
        resetMessage.textContent = '🧹 Formulario limpiado correctamente';
        
        form.appendChild(resetMessage);
        
        // Remover mensaje después de 3 segundos
        setTimeout(() => {
            if (resetMessage.parentNode) {
                resetMessage.remove();
            }
        }, 3000);
    }
}

// Función para actualizar contador de caracteres
function updateCharCount() {
    const mensajeField = document.getElementById('mensaje');
    const charCount = document.getElementById('charCount');
    
    const currentLength = mensajeField.value.length;
    charCount.textContent = currentLength;
    
    // Cambiar color según la proximidad al límite
    if (currentLength > 900) {
        charCount.className = 'text-red-600 font-bold';
    } else if (currentLength > 750) {
        charCount.className = 'text-yellow-600 font-semibold';
    } else {
        charCount.className = 'text-gray-500';
    }
}

// Función para mostrar mensaje de éxito
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    const form = document.getElementById('contactForm');
    
    // Mostrar mensaje con animación
    successMessage.classList.remove('hidden');
    successMessage.style.opacity = '0';
    successMessage.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        successMessage.style.opacity = '1';
        successMessage.style.transform = 'translateY(0)';
        successMessage.style.transition = 'all 0.5s ease';
    }, 100);
    
    // Scroll hacia el mensaje
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Limpiar formulario después del éxito
    setTimeout(() => {
        form.reset();
        clearAllErrors();
        updateCharCount();
    }, 2000);
}

// Función para validación en tiempo real
function setupRealTimeValidation() {
    const form = document.getElementById('contactForm');
    const fields = form.querySelectorAll('input, select, textarea');
    
    fields.forEach(field => {
        // Validar al perder el foco
        field.addEventListener('blur', function() {
            if (formSubmitted || this.value.trim() !== '') {
                validateSingleField(this);
            }
        });
        
        // Validar mientras se escribe (con debounce)
        if (field.type === 'email' || field.type === 'text' || field.type === 'tel') {
            let timeout;
            field.addEventListener('input', function() {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    if (this.value.trim() !== '') {
                        validateSingleField(this);
                    }
                }, 500); // Espera 500ms después de dejar de escribir
            });
        }
    });
}

// Función para validar un campo individual
function validateSingleField(field) {
    const fieldName = field.name;
    const fieldValue = field.value;
    
    switch(fieldName) {
        case 'nombre':
            return validateNombre(fieldValue);
        case 'email':
            return validateEmail(fieldValue);
        case 'telefono':
            return validateTelefono(fieldValue);
        case 'tipoConsulta':
            return validateTipoConsulta(fieldValue);
        case 'mensaje':
            return validateMensaje(fieldValue);
        case 'aceptarTerminos':
            return validateTerminos(field.checked);
        default:
            return true;
    }
}

// Función para autocompletar sugerencias
function setupAutocompleteSuggestions() {
    const emailField = document.getElementById('email');
    const nombreField = document.getElementById('nombre');
    
    // Sugerencias para email
    emailField.addEventListener('input', function() {
        const value = this.value.toLowerCase();
        const suggestions = [];
        
        // Detectar dominios comunes y sugerir
        if (value.includes('@') && !value.includes('.')) {
            const [user, domain] = value.split('@');
            if (domain && !domain.includes('.')) {
                const commonDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
                commonDomains.forEach(commonDomain => {
                    if (commonDomain.startsWith(domain)) {
                        suggestions.push(`${user}@${commonDomain}`);
                    }
                });
            }
        }
        
        // Mostrar sugerencias si las hay
        if (suggestions.length > 0) {
            showEmailSuggestions(suggestions);
        } else {
            hideEmailSuggestions();
        }
    });
    
    // Capitalizar primera letra del nombre automáticamente
    nombreField.addEventListener('input', function() {
        const words = this.value.split(' ');
        const capitalizedWords = words.map(word => {
            if (word.length > 0) {
                return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
            }
            return word;
        });
        
        const cursorPosition = this.selectionStart;
        this.value = capitalizedWords.join(' ');
        this.setSelectionRange(cursorPosition, cursorPosition);
    });
}

// Función para mostrar sugerencias de email
function showEmailSuggestions(suggestions) {
    const emailField = document.getElementById('email');
    const suggestionContainer = emailField.closest('.form-group').querySelector('.suggestion-container');
    
    if (suggestionContainer && suggestions.length > 0) {
        suggestionContainer.innerHTML = `💡 ¿Quisiste escribir: ${suggestions[0]}?`;
        suggestionContainer.classList.remove('hidden');
        
        // Hacer clic en la sugerencia para autocompletar
        suggestionContainer.style.cursor = 'pointer';
        suggestionContainer.onclick = function() {
            emailField.value = suggestions[0];
            validateEmail(suggestions[0]);
            hideEmailSuggestions();
        };
    }
}

// Función para ocultar sugerencias de email
function hideEmailSuggestions() {
    const emailField = document.getElementById('email');
    const suggestionContainer = emailField.closest('.form-group').querySelector('.suggestion-container');
    
    if (suggestionContainer) {
        suggestionContainer.classList.add('hidden');
        suggestionContainer.onclick = null;
        suggestionContainer.style.cursor = 'default';
    }
}

// Función para formatear teléfono automáticamente
function setupPhoneFormatting() {
    const telefonoField = document.getElementById('telefono');
    
    telefonoField.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, ''); // Solo números
        
        // Si empieza con 569, formatear como +56 9 XXXX XXXX
        if (value.startsWith('569') && value.length >= 3) {
            if (value.length <= 11) {
                value = '+56 9 ' + value.substr(3, 4) + (value.length > 7 ? ' ' + value.substr(7) : '');
            }
        }
        // Si empieza con 56, formatear como +56 9 XXXX XXXX
        else if (value.startsWith('56') && value.length >= 2) {
            if (value.length <= 11) {
                value = '+56 ' + (value.substr(2, 1) || '9') + (value.length > 3 ? ' ' + value.substr(3, 4) : '') + (value.length > 7 ? ' ' + value.substr(7) : '');
            }
        }
        // Si empieza con 9, formatear como 9 XXXX XXXX
        else if (value.startsWith('9') && value.length >= 1) {
            if (value.length <= 9) {
                value = '9 ' + (value.length > 1 ? value.substr(1, 4) : '') + (value.length > 5 ? ' ' + value.substr(5) : '');
            }
        }
        
        this.value = value;
    });
}

// Event Listeners principales
document.addEventListener('DOMContentLoaded', function() {
    console.log('MTB Components - Página de contacto cargada');
    
    const form = document.getElementById('contactForm');
    const mensajeField = document.getElementById('mensaje');
    
    // Configurar validaciones y funcionalidades
    setupRealTimeValidation();
    setupAutocompleteSuggestions();
    setupPhoneFormatting();
    
    // Contador de caracteres del mensaje
    mensajeField.addEventListener('input', updateCharCount);
    updateCharCount(); // Inicializar contador
    
    // Manejar envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        formSubmitted = true;
        
        console.log('Intentando enviar formulario...');
        
        if (validateForm(this)) {
            console.log('✅ Formulario válido - enviando...');
            
            // Simular envío (en un proyecto real aquí iría la llamada al servidor)
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            // Mostrar estado de carga
            submitButton.textContent = '📤 Enviando...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                showSuccessMessage();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                formSubmitted = false;
                
                console.log('✅ Formulario enviado correctamente');
            }, 2000);
            
        } else {
            console.log('❌ Formulario contiene errores');
            
            // Scroll al primer error
            const firstError = document.querySelector('.border-red-500');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });
    
    // Navegación suave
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
    
    console.log('%c¡Formulario de contacto listo! 📧', 
        'color: #32CD32; font-size: 14px; font-weight: bold;');
});

// Función para mostrar estadísticas del formulario (para debugging)
function showFormStats() {
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);
    
    console.log('📊 Estadísticas del formulario:');
    console.log(`- Campos completados: ${Array.from(formData.entries()).filter(([key, value]) => value.toString().trim() !== '').length}`);
    console.log(`- Campos totales: ${form.querySelectorAll('input, select, textarea').length}`);
    console.log(`- Estado: ${validateForm(form) ? 'Válido' : 'Inválido'}`);
}

// Accesibilidad mejorada
function setupAccessibilityFeatures() {
    // Agregar navegación por teclado
    const formFields = document.querySelectorAll('input, select, textarea, button');
    
    formFields.forEach((field, index) => {
        field.addEventListener('keydown', function(e) {
            // Enter para pasar al siguiente campo (excepto en textarea y submit)
            if (e.key === 'Enter' && this.tagName !== 'TEXTAREA' && this.type !== 'submit') {
                e.preventDefault();
                const nextField = formFields[index + 1];
                if (nextField) {
                    nextField.focus();
                }
            }
        });
    });
    
    // Agregar descripciones ARIA para lectores de pantalla
    document.querySelectorAll('input[required], select[required], textarea[required]').forEach(field => {
        field.setAttribute('aria-required', 'true');
    });
}