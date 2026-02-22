const container = document.querySelector('.container');
let currentIndex = 0;
const totalPanels = 3;

function updateSlide() {
  container.style.transform = `translateX(-${currentIndex * 100}vw)`;
}

document.addEventListener('keydown', (e) => {
  if (e.key === "ArrowRight" && currentIndex < totalPanels - 1) {
    currentIndex++;
    updateSlide();
  }
  if (e.key === "ArrowLeft" && currentIndex > 0) {
    currentIndex--;
    updateSlide();
  }
});

window.addEventListener('wheel', (e) => {
  if (e.deltaY > 0 && currentIndex < totalPanels - 1) {
    currentIndex++;
  } else if (e.deltaY < 0 && currentIndex > 0) {
    currentIndex--;
  }
  updateSlide();
});
