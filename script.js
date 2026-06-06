const banner = document.getElementById("banner");
const header = document.getElementById("header");
const heroSlides = document.querySelectorAll(".hero-slide-1, .hero-slide-2");

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;

  // 1. Existing Header Logic
  if (scrolled > 80) {
    banner.classList.add("hide");
    header.classList.add("scrolled");
  } else {
    banner.classList.remove("hide");
    header.classList.remove("scrolled");
  }

  const yPos = scrolled * 0.8;

  heroSlides.forEach((slide) => {
    slide.style.backgroundPosition = `center ${yPos}px`;
  });
});

const swiper = new Swiper(".hero-swiper", {
  loop: true,

  pagination: {
    el: ".swiper-pagination",
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

const bestsellersCardItems = [
  {
    id: 1,
    name: "Organic Tropical Green Tea",
    category: "Tea Sachets",
    price: "From $11.95",
    rating: 4.71,
    reviews: 84,
    description:
      "Our Organic Tropical Green is a fruity and fun take on a classic green tea.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/organic_tropical_green_tea_sachet_featured.webp?v=1771579242&width=900",
    bgColor: "#c1ee91",
  },
  {
    id: 2,
    name: "Herbal Tea Trio",
    category: "Gifts & Samplers",
    price: "$33.30",
    rating: 5,
    reviews: 2,
    description: "A trio of soothing herbal teas.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/bundle-herbal-tea-trio-featured-image.webp?v=1772174356&width=900",
    bgColor: "#ffd884",
  },
  {
    id: 3,
    name: "Organic Peppermint - 50 Naked Tea Sachets",
    category: "Naked Sachets",
    price: "$21.95",
    rating: 5,
    reviews: 11,
    description:
      "Our organic Peppermint tea is made from peppermint grown in Washington State.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/peppermint_naked_featured.webp?v=1771580547&width=900",
    bgColor: "#b0e8c1",
  },
  {
    id: 4,
    name: "Classic Bamboo Tea Chest",
    category: "Gifts & Samplers",
    price: "$42.95",
    rating: 4.85,
    reviews: 41,
    description:
      "This 6-slot bamboo box offers a sampling of eight sachets each of six of our best selling teas.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/peppermint_naked_featured.webp?v=1771580547&width=900",
    bgColor: "#c1e4f8",
  },
  {
    id: 5,
    name: "Nice Matcha Tea Latte Mix",
    category: "Latte Mix",
    price: "From $12.95",
    rating: 3,
    reviews: 23,
    description:
      "Our Nice Matcha is a lightly sweetened powdered mix meant for making tea lattes simple.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/Bamboo_Tea_Chest.webp?v=1772543139&width=900",
    bgColor: "#c1e4f8",
  },
  {
    id: 6,
    name: "Nice Chai Tea Latte Mix",
    category: "Latte Mix",
    price: "From $12.95",
    rating: 4,
    reviews: 36,
    description:
      "Our Nice Chai is a not too sweet, not too spicy, powdered latte mix meant for making tea lattes simple.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/organic_high_mountain_chai_tea_sachet_featured.webp?v=1771578289&width=750.0",
    bgColor: "#ffcb96",
  },
  {
    id: 7,
    name: "Organic Mountain High Chai Tea",
    category: "Tea Sachets",
    price: "From $11.95",
    rating: 4.79,
    reviews: 108,
    description:
      "An ode to our Rocky Mountain roots, our organic Mountain High Chai takes your tastebuds down a spice-filled ski slope.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/organic_high_mountain_chai_tea_sachet_featured.webp?v=1771578289&width=750.0",
    bgColor: "#ffd1b8",
  },
  {
    id: 8,
    name: "Organic Earl Grey - 50 Naked Tea Sachets",
    category: "Naked Sachets",
    price: "$21.95",
    rating: 3.37,
    reviews: 123,
    description:
      "Earl Grey's distinctive aroma comes from bergamot - a citrus fruit about the size of an orange but yellow-green and slightly pear-shaped.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/Naked_Tea.webp?v=1771401766&width=750.0",
    bgColor: "#cce3ff",
  },
  {
    id: 9,
    name: "Alpine Berry - 15 Naked Tea Sachets",
    category: "Naked Sachets",
    price: "From $8.95",
    rating: 5,
    reviews: 88,
    description:
      "Our signature herbal blend, Alpine Berry is a caffeine-free, naturally sweet and tart tea.",
    imageUrl:
      "https://www.twoleavestea.com/cdn/shop/files/alpine_berry_naked_featured.webp?v=1771496640&width=300.0%20240w,//www.twoleavestea.com/cdn/shop/files/alpine_berry_naked_featured.webp?v=1771496640&width=375.0%20300w,//www.twoleavestea.com/cdn/shop/files/alpine_berry_naked_featured.webp?v=1771496640&width=450.0%20360w,//www.twoleavestea.com/cdn/shop/files/alpine_berry_naked_featured.webp?v=1771496640&width=525.0%20420w,//www.twoleavestea.com/cdn/shop/files/alpine_berry_naked_featured.webp?v=1771496640&width=600.0%20480w,//www.twoleavestea.com/cdn/shop/files/alpine_berry_naked_featured.webp?v=1771496640&width=750.0%20600w",
    bgColor: "#aee0f9",
  },
];

const bestsellerWrapper = document.getElementById("best-seller-wrapper");

bestsellersCardItems.forEach((item) => {
  bestsellerWrapper.innerHTML += `
    <div class="swiper-slide">
    <div class="best-seller-card" style="background-color: ${item.bgColor};">
        <div class="card-top">
          <span class="card-category">${item.category}</span>
          <div class="card-">★ ${item.rating} (${item.reviews})</div>
        </div>

         <img
    src="${item.imageUrl}"
    alt="${item.name}"
  >

        <button class="add-btn"><i class="icon-plus"></i> <span>Add</span></button>
      </div>

      <div class="card-info">
        <h3>${item.name}</h3>
      <p class="product-price">${item.price}</p>
<p class="product-description">${item.description}</p>
      </div>
    </div>
  `;
});

const bestSellerSwiper = new Swiper(".best-seller-swiper", {
  spaceBetween: 20,

  navigation: {
    nextEl: ".best-next",
    prevEl: ".best-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1.2,
    },
    640: {
      slidesPerView: 2.2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
    1400: {
      slidesPerView: 5,
    },
  },
});
