document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("image");
  if (!container) return;

  // Replace these with your actual image paths and descriptions
  const slidesData = [
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzeih58da6B-LC4wQop5HKj5SerDhXHC2DCaZs199PZg&s=10", alt: "Slide 1" },
    { src: "https://www.iu.ac.bd/public/images/Administrative_Building.jpg", alt: "Slide 2" },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxNSEli0fKy7Yo40Cu6eKnST9avBBFWeT0PKOjeqkCh4OQnIzM9wwet-w&s=10", alt: "Slide 3" },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsQYVj1AtJnIeOQLBSwTFr0GB-PTstPFUgLyARLAGJ-OjL5FWB9o6XwUPt&s=10", alt: "Slide 4" }
  ];

  // Retrieve the last saved slide index from sessionStorage (or start at 0)
  let currentIndex = parseInt(sessionStorage.getItem("activeSlideIndex")) || 0;
  if (currentIndex >= slidesData.length) currentIndex = 0;

  // Build and inject each slide directly into #image
  slidesData.forEach((data, index) => {
    const slideDiv = document.createElement("div");
    slideDiv.className = index === currentIndex ? "slide active" : "slide";

    const img = document.createElement("img");
    img.src = data.src;
    img.alt = data.alt;

    slideDiv.appendChild(img);
    container.appendChild(slideDiv);
  });

  const slides = container.querySelectorAll(".slide");

  // Rotate slides every 4 seconds and save the current position
  setInterval(() => {
    slides[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % slides.length;
    slides[currentIndex].classList.add("active");

    sessionStorage.setItem("activeSlideIndex", currentIndex);
  }, 4000);
});