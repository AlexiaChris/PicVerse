console.log("JavaScript is loaded!");
const form = document.getElementById("submissionForm");
const email = document.getElementById("email");
const title = document.getElementById("title");
const otherTags = document.getElementById("otherTags");
const fileInput = document.getElementById("fileInput");
const thumbnailImg = document.getElementById("thumbnailImg");
const thumbnailVid = document.getElementById("thumbnailVid");
const yes = document.getElementById("yes");
const no = document.getElementById("no");

email.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault(); // Prevent form submission
        alert("Email must end with @gmail.com");
    }
});

otherTags.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault(); // Prevent form submission
        alert("Tags must start with #");
    }
});

function triggerFileInput() {
    fileInput.value = '';
    fileInput.click();
}

fileInput.addEventListener('change', function () {
    const file = this.files[0];
    const fileNameSpan = document.getElementById('fileName');
    if (file) {
        const fileType = file.type;
        fileNameSpan.textContent = file.name;

        // Handle image
        if (fileType.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function (e) {
                thumbnailImg.src = e.target.result;
                thumbnailImg.style.display = 'block';
                thumbnailVid.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
        // Handle video
        else if (fileType.startsWith('video/')) {
            const videoURL = URL.createObjectURL(file);
            thumbnailVid.src = videoURL;
            thumbnailVid.style.display = 'block';
            thumbnailImg.style.display = 'none';
        }
        // Not supported
        else {
            alert('Please upload a valid image or video file.');
            thumbnailImg.style.display = 'none';
            thumbnailVid.style.display = 'none';
        }
    } else {
        fileNameSpan.textContent = 'No file chosen';
        thumbnailImg.style.display = 'none';
        thumbnailVid.style.display = 'none';
    }
});




// Form submission (basic validation alert)
form.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent real submission

    //title
    if (title.value.length < 1) {
        alert("Title is required");
        return;
    }

    //otherTags
    if (otherTags.value.length > 1 && !otherTags.value.startsWith('#')) {
        alert("Tags must start with #");
        return
    }  

    //radio button
    if (!yes.checked && !no.checked) {
        alert("Please select an option");
        return;
    }

    alert('Your art has been submitted! 🎨✨');

    form.reset();
    thumbnailImg.style.display = 'none';
    thumbnailVid.style.display = 'none';
});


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


