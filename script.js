window.onload = function(){
  setTimeout(function(){
    document.getElementById("logoLoader").classList.add("move");
    document.body.classList.remove("loading-bg");
  }, 2000);
};




/* IMAGE SLIDER */
let slideIndex = 0;
const imageSlider = document.getElementById("imageSlider");

if (imageSlider) {
  const slides = imageSlider.querySelectorAll("img");

  setInterval(() => {
    slideIndex++;
    if (slideIndex >= slides.length) {
      slideIndex = 0;
    }

    imageSlider.style.transform = `translateX(-${slideIndex * 100}%)`;
  }, 3000);
}




const amountSlider = document.getElementById("amountSlider");
const amountBox = document.getElementById("amountBox");
const emiText = document.getElementById("emi");
const interestText = document.getElementById("interest");
const totalText = document.getElementById("total");
const rateText = document.getElementById("rate");

let months = 6;

function getInterestRate(amount) {
  if (amount <= 500000) return 10.45;
  if (amount <= 2000000) return 11.25;
  return 12.10;
}

function calculateLoan() {
  if (!amountSlider) return;

  let principal = Number(amountSlider.value);

  // Update interest rate based on amount
  let rate = getInterestRate(principal);
  rateText.innerText = rate.toFixed(2);

  let monthlyRate = rate / 12 / 100;

  let emi = (principal * monthlyRate) /
            (1 - Math.pow(1 + monthlyRate, -months));

  let total = emi * months;
  let interest = total - principal;

  // Update UI
  emiText.innerText = "₹" + Math.round(emi).toLocaleString();
  interestText.innerText = Math.round(interest).toLocaleString();
  totalText.innerText = Math.round(total).toLocaleString();

  if (amountBox) {
    amountBox.innerText = principal.toLocaleString();
  }
}

amountSlider.addEventListener("input", calculateLoan);

/* Duration buttons */
document.querySelectorAll(".duration-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".duration-btn")
      .forEach(b=>b.classList.remove("active"));

    btn.classList.add("active");
    months = Number(btn.dataset.months) || 6;
    calculateLoan();
  });
});

calculateLoan();

