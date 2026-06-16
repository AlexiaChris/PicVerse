document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
    const navmenu = document.getElementById('nav-menu');
  
    // Toggle the nav menu on mobile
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


let slideNumber = ["slide1", "slide2", "slide3", "slide4", "slide5"];
let current = 0;

setInterval(() => {
  let currentSlide = document.getElementById(slideNumber[current]);
  currentSlide.classList.remove("active");

  current = (current + 1) % slideNumber.length;

  let nextSlide = document.getElementById(slideNumber[current]);
  nextSlide.classList.add("active");
}, 3000);

const likeContainers = document.querySelectorAll('.likes');
    likeContainers.forEach(container => {
        const svg = container.querySelector('svg');
        const likeLabel = container.querySelector('.hover-likes');
        const imgSrc = container.closest('.artwork-card').querySelector('img').src;

        const unlikedSVG = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#fff" d="M12.404 6.145c-.23.2-.583.2-.812 0c-1.782-1.55-4.43-1.608-6.249.329c-3.984 5.045 1.8 9.497 5.615 12.195a1.8 1.8 0 0 0 2.08 0c3.843-2.711 9.6-7.15 5.615-12.195c-1.818-1.937-4.468-1.879-6.25-.329" stroke-width="0.5" stroke="#fff"/></svg>`;

        const likedSVG = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#FF914D" d="M12.404 6.145c-.23.2-.583.2-.812 0c-1.782-1.55-4.43-1.608-6.249.329c-3.984 5.045 1.8 9.497 5.615 12.195a1.8 1.8 0 0 0 2.08 0c3.843-2.711 9.6-7.15 5.615-12.195c-1.818-1.937-4.468-1.879-6.25-.329" stroke-width="0.5" stroke="#FF914D"/></svg>`;

        container.setAttribute('data-liked', 'false');

        container.addEventListener('click', (e) => {
            e.stopPropagation();
            let liked = container.getAttribute('data-liked') === 'true';
            let count = parseInt(likeLabel.textContent);

            if (liked) {
            count--;
            container.setAttribute('data-liked', 'false');
            container.querySelector('svg').outerHTML = unlikedSVG;
            } else {
            count++;
            container.setAttribute('data-liked', 'true');
            container.querySelector('svg').outerHTML = likedSVG;
            }

            likeLabel.textContent = count;

            //popup likes
            if (popupBackdrop.style.display === 'flex' && popupImg.src === imgSrc) {
            popupLikes.textContent = count;
            }
        });
    });
