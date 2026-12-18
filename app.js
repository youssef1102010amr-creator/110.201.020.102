
const welcomeScreen = document.getElementById("welcomeScreen");
const mainContent = document.getElementById("mainContent");

const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const error = document.getElementById("error");

// دخول الموقع

function login() {

  if (passwordInput.value === "love") {

    error.textContent = "";

    welcomeScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");

    createHearts(50);
    createSparkles(40);

    mainContent.scrollIntoView({
      behavior: "smooth"
    });

  } else {

    error.textContent = "كلمة السر غير صحيحة ❤️";

    passwordInput.value = "";

    passwordInput.focus();

  }

}

loginBtn.addEventListener("click", login);

passwordInput.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    login();
  }
});

// إنشاء القلوب

function createHearts(number) {

  const container = document.getElementById("hearts");

  for (let i = 0; i < number; i++) {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.textContent = ["❤️", "💗", "💕", "💖", "💘"][
      Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 30) + "px";

    heart.style.animationDuration = (5 + Math.random() * 6) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 12000);

  }

}

// إنشاء اللمعات

function createSparkles(number) {

  const container = document.getElementById("sparkles");

  for (let i = 0; i < number; i++) {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.textContent = ["✨", "⭐", "💫"][
      Math.floor(Math.random() * 3)
    ];

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.fontSize = (15 + Math.random() * 25) + "px";

    container.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 2000);

  }

}

// تأثيرات مستمرة

setInterval(() => {
  createHearts(3);
  createSparkles(2);
}, 1200);

// المفاجأة

document.getElementById("surpriseBtn").addEventListener("click", () => {

  document.getElementById("surprise").classList.remove("hidden");

  createHearts(60);
  createSparkles(60);

});
