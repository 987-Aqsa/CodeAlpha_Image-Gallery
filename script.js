// Filter function
function filterImages(type) {
  const images = document.querySelectorAll(".gallery img");
  images.forEach(img => {
    if (type === "all" || img.classList.contains(type)) {
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}

// Lightbox functions
function openLightbox(src) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  lightboxImg.src = src;
  lightbox.style.display = "flex";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.style.display = "none";
}
