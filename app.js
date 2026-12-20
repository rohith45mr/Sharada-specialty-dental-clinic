let currentIndex = 0;

const track = document.getElementById("testimonialTrack");
const cards = document.querySelectorAll(".testimonial-card");

function getVisibleCards() {
  if (window.innerWidth <= 1000) {
    return 1;
  }

  return 2;
}

function updateSlider() {
  if (!track || cards.length === 0) return;

  const gap = 62;
  const cardWidth = cards[0].offsetWidth + gap;

  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

function nextSlide() {
  const visibleCards = getVisibleCards();
  const maxIndex = Math.max(cards.length - visibleCards, 0);

  if (currentIndex < maxIndex) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }

  updateSlider();
}

function prevSlide() {
  const visibleCards = getVisibleCards();
  const maxIndex = Math.max(cards.length - visibleCards, 0);

  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = maxIndex;
  }

  updateSlider();
}

window.addEventListener("resize", updateSlider);
window.addEventListener("load", updateSlider);