


  const track = document.querySelector('.carousel-track');
  const images = document.querySelectorAll('.carousel-track img');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  let index = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % images.length;
    updateCarousel();
  });

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + images.length) % images.length;
    updateCarousel();
  });

emailjs.init("YOUR_PUBLIC_KEY"); // replace

let selectedRating = 0;

document.querySelectorAll(".bwStars i").forEach(star => {
  star.addEventListener("click", () => {
    selectedRating = star.getAttribute("data-rate");

    document.querySelectorAll(".bwStars i").forEach(s => {
      s.classList.remove("active");
    });

    for (let i = 0; i < selectedRating; i++) {
      document.querySelectorAll(".bwStars i")[i].classList.add("active");
    }
  });
});
// feed
document.getElementById("bwFeedbackForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = bwUserName.value.trim();
  const email = bwUserEmail.value.trim();
  const message = bwUserMessage.value.trim();

  if (!name || !email || !message || selectedRating == 0) {
    alert("Please fill all fields and select rating!");
    return;
  }

  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    user_name: name,
    user_email: email,
    user_message: message,
    user_rating: selectedRating
  }).then(() => {
    bwSuccessAlert.style.display = "block";
    this.reset();
    selectedRating = 0;
    document.querySelectorAll(".bwStars i").forEach(s => s.classList.remove("active"));
  });
});
// recapcha
function validateCaptcha() {
  const captcha = document.getElementById("fakeCaptcha");
  if (!captcha.checked) {
    alert("Please confirm you are not a robot 🤖");
  } else {
    alert("Feedback submitted successfully ✅");
  }
}







document.addEventListener("DOMContentLoaded", function () {

    const dropdown = document.querySelector('.simple-dropdown');
    const title = document.getElementById('currentPage');

    // Agar page par mobile dropdown hi nahi hai
    if (!dropdown || !title) return;

    // Toggle open / close
    title.addEventListener('click', () => {
        dropdown.classList.toggle('active');
    });

    // Page name mapping
    const pageMap = {
        "facts.html": "Facts",
        "biography.html": "Biographical",
        "curriculum vitea.html": "Curriculum Vitae",
        "nobellecture.html": "Nobel Prize Lecture",
        "skills.html": "Skills",
        "photogallery.html": "Photo Gallery",
        "pressrelease.html": "Press Release",
        "aword cermony speech.html": "Award Ceremony Speech"
    };

    // Current page name
    let currentPage = window.location.pathname.split("/").pop();
    currentPage = decodeURIComponent(currentPage);

    // Set title
    if (pageMap[currentPage]) {
        title.innerText = pageMap[currentPage];
    }

});












document.addEventListener('DOMContentLoaded', function() {
  const navToggleBtn = document.querySelector('.nav-container__toggle-btn');
  const navMenu = document.querySelector('.nav-container__menu');

  navToggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('show');
    const expanded = navToggleBtn.getAttribute('aria-expanded') === 'true';
    navToggleBtn.setAttribute('aria-expanded', !expanded);
  });

  const submenuToggleBtns = document.querySelectorAll('.nav-container__submenu-toggle-btn');

  submenuToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const submenu = btn.nextElementSibling;
      submenu.classList.toggle('show');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !expanded);
    });
  });
});





