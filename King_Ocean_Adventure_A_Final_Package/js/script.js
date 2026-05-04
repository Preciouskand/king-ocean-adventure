// King Ocean Adventure JavaScript

const facts = [
    "Sharks do not have bones. Their skeletons are made of cartilage.",
    "Dolphins use clicks and whistles to communicate with each other.",
    "Sea turtles can travel thousands of miles across the ocean.",
    "Blue whales are the largest animals known to have ever lived.",
    "Healthy oceans help support life all over the planet."
];

let factIndex = 0;
const factText = document.getElementById("factText");
const factButton = document.getElementById("factButton");

if (factButton && factText) {
    factButton.addEventListener("click", function() {
        factText.textContent = facts[factIndex];
        factIndex++;

        if (factIndex >= facts.length) {
            factIndex = 0;
        }
    });
}

const quizButton = document.getElementById("quizButton");
const quizAnswer = document.getElementById("quizAnswer");

if (quizButton && quizAnswer) {
    quizButton.addEventListener("click", function() {
        quizAnswer.classList.toggle("hidden");
    });
}

const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (form && formMessage) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        formMessage.textContent = "Thank you! Your message has been received for this class project.";
        form.reset();
    });
}
