let buttons = document.querySelectorAll(".service-btn");
let empty_msg = document.querySelector("#emptyMsg");
let bookBtn = document.querySelector(".book-now input[type='submit']");
let cartItems = document.querySelector("#cartItems");
let totalAmount = document.querySelector("#totalAmount");

bookBtn.disabled = true;
let count = 1;
let total = 0;

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.classList.toggle("added");
    let name = btn.dataset.name;
    let price = parseInt(btn.dataset.price);

    if (btn.classList.contains("added")) {
      btn.innerHTML = `Remove item <ion-icon name="remove-circle-outline"></ion-icon>`;
      btn.style.color = "red";
      btn.style.backgroundColor = "rgb(239, 205, 205)";

      bookBtn.disabled = false;
      bookBtn.style.backgroundColor = "#3c99e0";
      empty_msg.style.display = "none";
      let div = document.createElement("div");
      div.className = "cart-row";
      div.dataset.name = name;
      div.innerHTML = `
      <span class="span-cnt">${count}</span>
      <span>${name}</span>
      <span>${price}.00</span>
      `;
      cartItems.appendChild(div);
      count++;
      total += price;

      totalAmount.innerHTML = `₹` + total + `.00`;

      let fter = document.getElementById("fter");
      fter.style.display = "none";
    } else {
      btn.innerHTML = `Add item <ion-icon name="add-circle-outline"></ion-icon>`;
      btn.style.color = "initial";
      btn.style.backgroundColor = "rgb(218, 216, 216)";

      let carts = document.querySelectorAll(".cart-row");
      carts.forEach(function (cart) {
        if (cart.dataset.name === name) {
          cart.remove();
          total -= price;
          totalAmount.innerHTML = `₹` + total + `.00`;
        }
      });
      if (cartItems.children.length == 0) {
        empty_msg.style.display = "flex";
        count = 1;
        let fter = document.querySelector("#fter");
        fter.style.display = "initial";
        bookBtn.disabled = true;
        bookBtn.style.backgroundColor = "#b6b8df";
      }
      updateSerial();
    }
  });
});

function updateSerial() {
  let rows = document.querySelectorAll(".cart-row");
  count = 1;
  rows.forEach(function (row) {
    row.children[0].innerText = count++;
  });
}

let form = document.querySelector("form");
form.addEventListener("submit", function (evt) {
  evt.preventDefault();
  let booknow = document.querySelector(".book-now");
  let oldMsg = document.querySelector(".ftr");
  if (oldMsg) {
    oldMsg.remove();
  }
  let newdiv = document.createElement("div");
  newdiv.innerHTML = `<ion-icon name="checkmark-circle-outline"></ion-icon> Email has been sent successfully`;
  newdiv.classList.add("ftr");
  booknow.appendChild(newdiv);

  form.reset();

  setTimeout(() => {
    newdiv.classList.add("show");
  }, 2);
  setTimeout(() => {
    newdiv.classList.add("hide");
  }, 2000);
  setTimeout(() => {
    newdiv.remove();
  }, 2500);
});

const feedbacks = [
  {
    title: "Service Quality",
    text: `"I can't thank QuickFold enough for their impeccable service. My clothes
have never looked better, and the convenience of pickup and delivery
is unbeatable!"`,
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Anjali Gupta",
  },

  {
    title: "Service Quality",
    text: `"I've been using QuickFold for months now, and I'm consistently
impressed by their attention to detail and commitment
to customer satisfaction."`,
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    name: "Arunita Kumari",
  },

  {
    title: "Fast Delivery",
    text: `"Amazing experience! Pickup was on time and my clothes came back
perfectly folded and fresh."`,
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Rahul Sharma",
  },

  {
    title: "Customer Support",
    text: `"Customer support is very responsive and helpful.
Highly recommended laundry service!"`,
    img: "https://randomuser.me/api/portraits/women/12.jpg",
    name: "Priya Singh",
  },
];

let currentIndex = 0;

const container = document.querySelector(".feedback-container");
const leftArrow = document.querySelector(".arrow.left");
const rightArrow = document.querySelector(".arrow.right");

function createCard(data) {
  return `
<div class="feedback-card">

<h5>${data.title}</h5>

<p class="feedback-text">${data.text}</p>

<div class="user">
<img src="${data.img}">
<div>
<h4>${data.name}</h4>
<div class="stars">★★★★★</div>
</div>
</div>

<div class="quote">❞</div>

</div>
`;
}

function showCards() {
  container.innerHTML = "";

  let secondIndex = (currentIndex + 1) % feedbacks.length;

  container.innerHTML =
    createCard(feedbacks[currentIndex]) + createCard(feedbacks[secondIndex]);
}

rightArrow.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= feedbacks.length) {
    currentIndex = 0;
  }

  showCards();
});

leftArrow.addEventListener("click", () => {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = feedbacks.length - 1;
  }

  showCards();
});

showCards();
