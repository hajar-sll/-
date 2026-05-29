// LOADER

window.addEventListener("load", () => {

  const loader = document.getElementById("loader");

  loader.style.opacity = "0";

  loader.style.visibility = "hidden";

  loader.style.transition = "1s";

});

// FADE IN

const fadeElements =
document.querySelectorAll(".fade-in");

const observer =
new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add("active");

    }

  });

});

fadeElements.forEach(el => {
  observer.observe(el);
});

// CART

let cartCount = 0;

const cartSpan =
document.querySelector(".cart-btn span");

const orderButtons =
document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {

  button.addEventListener("click", () => {

    cartCount++;

    cartSpan.innerText = cartCount;

    button.innerText = "تمت الإضافة ✓";

    button.style.background = "#ffb703";

    button.style.color = "#000";

  });

});

// NAVBAR SCROLL

window.addEventListener("scroll", () => {

  const nav = document.querySelector("nav");

  if(window.scrollY > 100){

    nav.style.background = "#111";

  }else{

    nav.style.background = "rgba(0,0,0,0.7)";

  }

});