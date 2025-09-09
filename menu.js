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

menuBtn.onclick = () => {
  navbar.classList.toggle('active');
  menuBtn.classList.toggle('fa-times'); // 👈 aquí está el toggle del ícono
}

document.querySelector('#logo-link').addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // Desplazamiento suave al tope
  });

  // Opcional: cerrar el menú si está abierto en móviles
  navbar.classList.remove('active');
  menuBtn.classList.remove('fa-times'); // 👈 cerrar también el ícono si estaba en X
});
