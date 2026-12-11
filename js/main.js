/* Lente Verde Mañongo · Cineclub DocuLab */

(function () {
  'use strict';

  // --- Menú móvil ---
  var boton = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav-principal');

  if (boton && nav) {
    boton.addEventListener('click', function () {
      var abierto = nav.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', String(abierto));
      boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('abierto');
        boton.setAttribute('aria-expanded', 'false');
        boton.setAttribute('aria-label', 'Abrir menú');
      }
    });
  }

  // --- Año en el pie de página ---
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();

  // --- Aparición suave al desplazar ---
  var elementos = document.querySelectorAll('.pelicula, .propuesta, .principio, .contacto-tarjeta, .seccion-cabecera');

  if ('IntersectionObserver' in window) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.15 });

    elementos.forEach(function (el) {
      el.classList.add('revelar');
      observador.observe(el);
    });
  }
})();
