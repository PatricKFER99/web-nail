/* PROYECTO: ~NAILS BY BEA STUDIO
   Autor: Abraham Candia Berrospi
   Funcionalidades:
   1. Tema Claro/Oscuro
   2. Leer Más
   3. Validación Formulario
   4. Calculadora de Presupuesto (EXTRA)
*/

// 1. TEMA CLARO/OSCURO
const botonTema = document.getElementById('btn-tema');
botonTema.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        botonTema.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        botonTema.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// 2. LEER MÁS (En tarjeta Nail Art)
const btnLeerMas = document.getElementById('btn-leer-mas');
const infoOculta = document.getElementById('info-oculta');

btnLeerMas.addEventListener('click', function() {
    if (infoOculta.style.display === 'none') {
        infoOculta.style.display = 'block';
        btnLeerMas.textContent = 'Ocultar detalles -';
    } else {
        infoOculta.style.display = 'none';
        btnLeerMas.textContent = 'Leer detalles +';
    }
});

// 3. VALIDACIÓN FORMULARIO
const formulario = document.getElementById('formulario-contacto');
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();
    let nombre = document.getElementById('nombre').value;
    let email = document.getElementById('email').value;
    let mensaje = document.getElementById('mensaje').value;

    if (nombre.trim() === '' || mensaje.trim() === '') {
        alert('⚠️ Por favor, completa todos los campos.');
    } else if (!email.includes('@')) { 
        alert('⚠️ El correo debe ser válido (incluir @).');
    } else {
        alert('✅ ¡Gracias ' + nombre + '! Tu solicitud ha sido enviada.');
        formulario.reset();
    }
});

// 4. CALCULADORA DE PRESUPUESTO (FUNCIONALIDAD EXTRA)
const checkboxes = document.querySelectorAll('.service-check');
const totalDisplay = document.getElementById('total-price');

checkboxes.forEach(function(checkbox) {
    checkbox.addEventListener('change', calcularTotal);
});

function calcularTotal() {
    let total = 0;
    checkboxes.forEach(function(box) {
        if (box.checked) {
            total += parseInt(box.value);
        }
    });
    totalDisplay.textContent = 'S/ ' + total + '.00';
}