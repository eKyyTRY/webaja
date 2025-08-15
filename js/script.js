
// Inisialisasi AOS
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 1000,     // durasi animasi (ms)
    once: true,         // animasi hanya sekali
    easing: 'ease-in-out', // efek easing
  });
});





  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  // Toggle menu function
  function toggleMenu() {
    mobileMenu.classList.toggle('opacity-0');
    mobileMenu.classList.toggle('pointer-events-none');
    mobileMenu.classList.toggle('-translate-y-full');
    menuBtn.classList.toggle('open'); // add class for transform
  }

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent click from bubbling to document
    toggleMenu();
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (
      !menuBtn.contains(e.target) &&
      !mobileMenu.contains(e.target) &&
      !mobileMenu.classList.contains('pointer-events-none')
    ) {
      toggleMenu();
    }
  });

  // Close menu when link clicked
  document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu();
    });
  });









 const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target); // animasi hanya sekali
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.fade-slide-up').forEach((el) => {
    observer.observe(el);
  });







  const slider = document.getElementById("slider");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  let currentIndex = 0;
  const totalSlides = slider.children.length;

  function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
  });









   function submitToWA(event) {
    event.preventDefault();
    const nama = document.getElementById("name").value;
    const pesan = document.getElementById("message").value;

    const waNumber = "6287770713632";
    const url = `https://wa.me/${waNumber}?text=Halo%20KZ%20Store%2C%20saya%20${encodeURIComponent(nama)}.%0APesan%3A%20${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
  }