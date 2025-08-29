const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const starRain = document.getElementById("star-rain");
let currentInput = "";
let resetNext = false;

function createStar() {
  const star = document.createElement("div");
  star.className = "star";
  const size = Math.random() * 8 + 8;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.animationDuration = `${Math.random() * 0.7 + 1.2}s`;
  star.style.opacity = Math.random() * 0.5 + 0.5;
  starRain.appendChild(star);
  setTimeout(() => star.remove(), 1600);
}

let starInterval = null;
function startStarRain() {
  if (starInterval) return;
  starRain.classList.add("active");
  starInterval = setInterval(() => {
    for (let i = 0; i < 4; i++) createStar();
  }, 120);
}

function stopStarRain() {
  if (starInterval) {
    clearInterval(starInterval);
    starInterval = null;
  }
  starRain.classList.remove("active");
  starRain.innerHTML = "";
}

let starTimeout = null;
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Pop animation
    btn.classList.add("pop");
    setTimeout(() => btn.classList.remove("pop"), 150);

    if (btn.id === "equals") {
      startStarRain();
      if (starTimeout) clearTimeout(starTimeout);
      starTimeout = setTimeout(() => {
        stopStarRain();
        starTimeout = null;
      }, 2000);
    } else {
      stopStarRain();
      if (starTimeout) {
        clearTimeout(starTimeout);
        starTimeout = null;
      }
    }

    const value = btn.getAttribute("data-value");
    if (btn.id === "clear") {
      currentInput = "";
      display.value = "";
    } else if (btn.id === "equals") {
      try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
        resetNext = true;
      } catch {
        display.value = "Error";
        currentInput = "";
        resetNext = true;
      }
    } else {
      if (resetNext) {
        currentInput = "";
        resetNext = false;
      }
      currentInput += value;
      display.value = currentInput;
    }
  });
});
