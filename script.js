const menu = document.getElementById("lux-menu-btn");
const nav = document.getElementById("lux-nav");

const searchBtn = document.getElementById("lux-search-btn");
const searchPanel = document.getElementById("lux-search");

const cartBtn = document.getElementById("lux-cart-btn");
const cartPanel = document.getElementById("lux-cart");

menu.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", open);
});

searchBtn.addEventListener("click", () => {
  searchPanel.hidden = !searchPanel.hidden;

  if (!searchPanel.hidden) {
    document.getElementById("lux-input").focus();
  }
});

cartBtn.addEventListener("click", () => {
  cartPanel.hidden = !cartPanel.hidden;
});

document.getElementById("lux-find")
  .addEventListener("click", () => {
    const query = document.getElementById("lux-input")
      .value.trim();

    if (!query) return;

    const products = document.getElementById("products");
    if (products) {
      products.scrollIntoView({ behavior: "smooth" });
    }
  });

// هنگام اضافه شدن محصول به سبد خرید فراخوانی کن
function updateLuxCart(count) {
  document.getElementById("lux-count").textContent = count;
}


const products = document.querySelector("#slider");
const rightBtn = document.getElementById("rightBtn");
const leftBtn = document.getElementById("leftBtn");
let direction = 2;
// حرکت خودکار فقط برای عطرها
setInterval(function() {
    if (!products) return;
    products.scrollLeft += direction;
    if (products.scrollLeft >=
        products.scrollWidth - products.clientWidth - 2) {
        direction = -4;
    }
    if (products.scrollLeft <= 0) {
        direction = 1;
    }
}, 20);
// فلش سمت راست
rightBtn.addEventListener("click", function() {
    products.scrollBy({
        left: 270,
        behavior: "smooth"
    });
});
// فلش سمت چپ
leftBtn.addEventListener("click", function() {
    products.scrollBy({
        left: -270,
        behavior: "smooth"
    });
});
