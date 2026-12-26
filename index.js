document.addEventListener("DOMContentLoaded", function () {
  var menuButton = document.getElementById("menuButton");
  var dropdown = document.getElementById("dropdownContent");

  menuButton.addEventListener("click", function () {
    console.log("Dropdown toggled");
    if (dropdown.style.display === "block") {
      dropdown.style.display = "none";
    } else {
      dropdown.style.display = "block";
    }
  });

  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  // document.addEventListener("contextmenu", (e) => e.preventDefault());
  // document.addEventListener("keydown", (e) => {
  //   if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === "I")) {
  //     e.preventDefault();
  //   }
  // });

  const modal = document.querySelector(".booking-modal");
  const closeModal = document.querySelector(".close-modal");

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  const galleryImages = document.querySelectorAll(".gallery-grid img");

  galleryImages.forEach((image) => {
    image.addEventListener("click", () => {
      const preview = document.createElement("div");
      preview.classList.add("image-preview");
      preview.innerHTML = `
            <div class="preview-content">
                <img src="${image.src}" alt="Preview">
                <span class="close-preview">&times;</span>
            </div>
        `;
      document.body.appendChild(preview);

      const closePreview = preview.querySelector(".close-preview");
      closePreview.addEventListener("click", () => {
        preview.remove();
      });

      preview.addEventListener("click", (e) => {
        if (e.target === preview) {
          preview.remove();
        }
      });
    });
  });

  const roomSelect = document.querySelector("select");
  const guestsInput = document.querySelector('input[type="number"]');
  const checkInDate = document.querySelector(
    'input[type="date"]:first-of-type'
  );
  const checkOutDate = document.querySelector(
    'input[type="date"]:last-of-type'
  );

  function calculatePrice() {
    const roomPrices = {
      dorm: 25,
      private: 60,
      family: 100,
    };

    if (
      roomSelect.value &&
      guestsInput.value &&
      checkInDate.value &&
      checkOutDate.value
    ) {
      const start = new Date(checkInDate.value);
      const end = new Date(checkOutDate.value);
      const nights = (end - start) / (1000 * 60 * 60 * 24);

      if (nights > 0) {
        const basePrice = roomPrices[roomSelect.value];
        const totalPrice = basePrice * nights;

        const priceDisplay = document.createElement("p");
        priceDisplay.textContent = `Total Price: $${totalPrice}`;

        const existingPrice = document.querySelector(".price-display");
        if (existingPrice) {
          existingPrice.remove();
        }

        priceDisplay.classList.add("price-display");
        document.querySelector(".modal-content").appendChild(priceDisplay);
      }
    }
  }

  const scrollToTopBtn = document.getElementById("scrollToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.add("show");
    } else {
      scrollToTopBtn.classList.remove("show");
    }
  });

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  document
    .getElementById("bookNowButton")
    .addEventListener("click", function () {
      if (window.innerWidth <= 500) {
        window.location.href = "tel:+919819745933";
      } else {
        document.getElementById("bookModal").style.display = "block";
      }
    });

  document
    .getElementById("closeBookModal")
    .addEventListener("click", function () {
      document.getElementById("bookModal").style.display = "none";
    });
});
