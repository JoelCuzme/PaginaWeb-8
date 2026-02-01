document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Botón de Alerta Personalizada (Lógica de Interacción)
    const btnAlerta = document.getElementById('btnAlerta');
    
    if (btnAlerta) {
        btnAlerta.addEventListener('click', () => {
            alert('¡Promoción en Dari! Hoy 2x1 en Yogur Griego. ¡Aprovecha!');
        });
    }

    // 2. Validación Dinámica del Formulario
    const formulario = document.getElementById('formContacto');

    formulario.addEventListener('submit', (event) => {
        // Obtenemos los valores para validar la lógica del formulario
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const mensaje = document.getElementById('mensaje').value;

        if (!formulario.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            alert('Por favor, rellena todos los campos correctamente.');
        } else {
            event.preventDefault();
            alert(`¡Gracias ${nombre}! Hemos recibido tu consulta sobre nuestros lácteos.`);
            formulario.reset(); // Limpia el formulario tras el envío exitoso
            formulario.classList.remove('was-validated');
        }

        formulario.classList.add('was-validated');
    }, false);

});