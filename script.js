let btn = document.querySelector(".btn button");
let cartCount = document.querySelector(".cartCount p");
let remove = document.querySelector(".remove button");
let toggle = document.querySelector(".toggle");

let count =parseInt(localStorage.getItem("cartCount")) || 0;
updateCart();

let isDark = false;

function updateCart() {
  cartCount.innerText = count;
  localStorage.setItem("cartCount",count);
}

btn.addEventListener("click", () => {
  count++;
  updateCart();
  btn.innerText = "Added";
  btn.disabled = true;

  setTimeout(() => {
    btn.innerText = "Add to Cart";
    btn.disabled = false;
  }, 800);
});

remove.addEventListener("click", () => {
  if (count > 0) {
    count--;
    updateCart();
  }
});

toggle.addEventListener("click", () => {
  const body = document.body;
  isDark = !isDark;
  toggle.classList.toggle("dark");

  if (isDark) {
    body.style.background = "linear-gradient(135deg, #232526, #414345)";
    body.style.color = "#fff";
  } else {
    body.style.background = "linear-gradient(135deg, #fdfbfb, #ebedee)";
    body.style.color = "#000";
  }
});
