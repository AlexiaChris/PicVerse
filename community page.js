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

document.addEventListener("DOMContentLoaded", function () {
    const activeUsersBtn = document.getElementById("active-users");
    const recentActivityBtn = document.getElementById("recent-activity");
    const popupUsers = document.getElementById("popup-users");
    const popupRecent = document.getElementById("popup-recent");
    const backdrop = document.querySelector(".backdrop");

    activeUsersBtn.addEventListener('click', () => {
        popupUsers.classList.toggle('show-users');
        backdrop.classList.toggle('show-backdrop');
    });

    recentActivityBtn.addEventListener('click', () => {
        popupRecent.classList.toggle('show-recent');
        backdrop.classList.toggle('show-backdrop');
    });

    document.addEventListener('click', (e) => {
        if (
            popupUsers.classList.contains('show-users') &&
            !popupUsers.contains(e.target) &&
            !activeUsersBtn.contains(e.target)
        ) {
            popupUsers.classList.remove('show-users');
            backdrop.classList.remove('show-backdrop');
        }

        if (
            popupRecent.classList.contains('show-recent') &&
            !popupRecent.contains(e.target) &&
            !recentActivityBtn.contains(e.target)
        ) {
            popupRecent.classList.remove('show-recent');
            backdrop.classList.remove('show-backdrop');
        }
    });


    
});
