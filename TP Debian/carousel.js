const blogContainer = document.querySelector(".blog-items");
const posts = document.querySelectorAll(".post");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

function updateCarousel() {
  const offset = -currentIndex * 100;
  blogContainer.style.transform = `translateX(${offset}%)`;

  prevBtn.classList.toggle("hidden", currentIndex === 0);
  nextBtn.classList.toggle("hidden", currentIndex === posts.length - 1);
}

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateCarousel();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < posts.length - 1) {
    currentIndex++;
    updateCarousel();
  }
});
updateCarousel();
