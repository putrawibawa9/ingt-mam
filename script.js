const statusText = document.getElementById("statusText");
const resultCard = document.getElementById("resultCard");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const planButton = document.getElementById("planButton");
const noButton = document.getElementById("noButton");
const optionButtons = document.getElementById("optionButtons");
const yesButtons = document.querySelectorAll(".choice-yes");

const yesResponses = {
  ramen: {
    title: "Ramen it is.",
    message: "Warm broth, real food, and your day immediately gets better. I'll count that as excellent judgment."
  },
  satay: {
    title: "Satay after work sounds perfect.",
    message: "Protein, rice, and a solid catch-up session. That is a very responsible and attractive answer."
  },
  dessert: {
    title: "Dinner plus dessert has been approved.",
    message: "You get a proper meal, then something sweet. Honestly, this is the strongest decision on the board."
  }
};

const dodgeMessages = [
  "Nice try. The no button is feeling shy.",
  "That option has been moved for nutritional reasons.",
  "Nope, we are choosing dinner, not chaos.",
  "The universe insists on a better-fed Gek Lia."
];

let dodgeCount = 0;

function moveNoButton() {
  const containerRect = optionButtons.getBoundingClientRect();
  const buttonRect = noButton.getBoundingClientRect();
  const maxX = Math.max(containerRect.width - buttonRect.width, 0);
  const maxY = Math.max(containerRect.height - buttonRect.height, 0);

  const nextX = Math.random() * maxX;
  const nextY = Math.random() * maxY;

  noButton.style.left = `${nextX}px`;
  noButton.style.top = `${nextY}px`;
  noButton.style.right = "auto";
  noButton.style.bottom = "auto";

  statusText.textContent = dodgeMessages[dodgeCount % dodgeMessages.length];
  dodgeCount += 1;
}

function showResult(choice) {
  const response = yesResponses[choice];
  resultTitle.textContent = response.title;
  resultMessage.textContent = response.message;
  resultCard.classList.remove("hidden");
  statusText.textContent = "See? Choosing yes looks good on you.";
}

yesButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showResult(button.dataset.choice);
  });
});

["mouseenter", "touchstart", "focus"].forEach((eventName) => {
  noButton.addEventListener(eventName, moveNoButton, { passive: true });
});

noButton.addEventListener("click", moveNoButton);

planButton.addEventListener("click", () => {
  resultCard.classList.add("hidden");
  statusText.textContent = "Choose your preferred version of yes.";
});

window.addEventListener("resize", () => {
  noButton.style.left = "";
  noButton.style.top = "";
  noButton.style.right = "";
  noButton.style.bottom = "";
});
