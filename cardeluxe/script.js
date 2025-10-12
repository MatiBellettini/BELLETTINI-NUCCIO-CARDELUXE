document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("carouselTrack");
  const slides = document.querySelectorAll(".carousel-slide");
  let index = 0;

  function moveCarousel() {
    index = (index + 1) % slides.length;
    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;
  }

  setInterval(moveCarousel, 5000); // Cambia cada 5 segundos
});

document.addEventListener("DOMContentLoaded", function() {
  const formNewsletter = document.getElementById("newsletterForm");

  if (formNewsletter) {
    formNewsletter.addEventListener("submit", function(event) {
      event.preventDefault();
      alert("✅ Tu suscripción ha sido exitosa. ¡Gracias por unirte a Car Deluxe Premium!");
      formNewsletter.reset();
    });
  }
});
