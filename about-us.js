document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navmenu = document.getElementById('nav-menu');

  // Toggle the nav menu on smaller screens
  hamburger.addEventListener('click', () => {
    navmenu.classList.toggle('show-nav');
  });

  // Highlight the current page in navbar
  const links = document.querySelectorAll('.nav-right nav ul li a');
  const currentPage = window.location.pathname.split('/').pop().split('#')[0].split('?')[0];

  links.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
})
