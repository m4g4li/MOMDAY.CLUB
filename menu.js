
let lastScrollY = window.scrollY;

window.addEventListener('beforeunload', () => {
  sessionStorage.setItem('scrollPosition', window.scrollY);
});

window.addEventListener('load', () => {
  const savedScroll = sessionStorage.getItem('scrollPosition');

  if (savedScroll) {
    window.scrollTo(0, parseInt(savedScroll));
    sessionStorage.removeItem('scrollPosition');
  }
});

let navbar = document.querySelector('.navbar');
let menuBtn = document.querySelector('#menu-btn');
let navLinks = document.querySelectorAll('.navbar a');

// Abrir y cerrar el menú
menuBtn.onclick = () => {
  navbar.classList.toggle('active');
  menuBtn.classList.toggle('fa-bars');
  menuBtn.classList.toggle('fa-times');
};

// Cerrar el menú al seleccionar un enlace
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuBtn.classList.remove('fa-times');
    menuBtn.classList.add('fa-bars');
  });
});

// Cerrar el menú al hacer clic fuera
document.addEventListener('click', (e) => {
  if (
    !navbar.contains(e.target) &&
    !menuBtn.contains(e.target) &&
    navbar.classList.contains('active')
  ) {
    navbar.classList.remove('active');
    menuBtn.classList.remove('fa-times');
    menuBtn.classList.add('fa-bars');
  }
});

// Desplazamiento suave al presionar el logo
document.querySelector('#logo-link').addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  // Cerrar el menú si está abierto
  navbar.classList.remove('active');
  menuBtn.classList.remove('fa-times');
  menuBtn.classList.add('fa-bars');
});

