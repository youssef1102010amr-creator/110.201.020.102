
const envelope = document.getElementById("envelope");
const lighter = document.getElementById("lighter");
const hint = document.getElementById("hint");

const secretSection = document.getElementById("secretSection");
const loveLetter = document.getElementById("loveLetter");

let dragging = false;
let burned = false;
let startX = 0;
let startY = 0;

// سحب الولاعة الافتراضية

lighter.addEventListener("pointerdown", (e) => {
  if (burned) return;

  dragging = true;

  const rect = lighter.getBoundingClientRect();

  startX = e.clientX - rect.left;
  startY = e.clientY - rect.top;

  lighter.setPointerCapture(e.pointerId);
});

lighter.addEventListener("pointermove", (e) => {
  if (!dragging || burned) return;

  lighter.style.position = "fixed";
  lighter.style.left = (e.clientX - startX) + "px";
  lighter.style.top = (e.clientY - startY) + "px";
  lighter.style.zIndex = "100";

  const envelopeRect = envelope.getBoundingClientRect();

  const distanceX = Math.abs(
    e.clientX - (envelopeRect.left + envelopeRect.width / 2)
  );

  const distanceY = Math.abs(
    e.clientY - (envelopeRect.top + envelopeRect.height / 2)
  );

  if (distanceX < 150 && distanceY < 130) {
    burnEnvelope();
  }
});

lighter.addEventListener("pointerup", () => {
  dragging = false;
});

// تأثير الاحتراق السحري

function burnEnvelope() {
  if (burned) return;

  burned = true;

  hint.textContent = "رسالتك وصلت يا ريم ❤️✨";

  envelope.classList.add("open");

  createSparks(35);

  setTimeout(() => {
    envelope.classList.add("burning");
  }, 900);

  setTimeout(() => {
    document.getElementById("envelopeSection")
      .classList.add("hidden");

    secretSection.classList.remove("hidden");

    secretSection.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    createHearts(20);
  }, 3000);
}

// النجوم والشرارات

function createSparks(number) {
  for (let i = 0; i < number; i++) {
    const spark = document.createElement("div");

    spark.className = "spark";
    spark.textContent = ["✨", "💖", "⭐", "💕"][Math.floor(Math.random() * 4)];

    spark.style.left = Math.random() * 100 + "vw";
    spark.style.top = Math.random() * 70 + "vh";
    spark.style.fontSize = (15 + Math.random() * 25) + "px";

    document.body.appendChild(spark);

    setTimeout(() => spark.remove(), 1200);
  }
}

// القلوب المتحركة

function createHearts(number = 1) {
  const container = document.getElementById("hearts");

  for (let i = 0; i < number; i++) {
    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.textContent = ["❤️", "💗", "💕", "💖", "💘"][
      Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 30) + "px";
    heart.style.animationDuration = (5 + Math.random() * 7) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
  }
}

// قلوب مستمرة في الخلفية

setInterval(() => {
  createHearts(2);
}, 900);

// كلمة السر

const unlockBtn = document.getElementById("unlockBtn");

unlockBtn.addEventListener("click", unlockMessage);

document.getElementById("password").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    unlockMessage();
  }
});

function unlockMessage() {
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (password === "love") {

    error.textContent = "";

    secretSection.classList.add("hidden");
    loveLetter.classList.remove("hidden");

    loveLetter.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    createHearts(40);
    createSparks(30);

  } else {
    error.textContent = "كلمة السر مش صحيحة، حاولي تاني ❤️";
  }
}

// المفاجأة

document.getElementById("surpriseBtn").addEventListener("click", () => {

  const surprise = document.getElementById("surprise");

  surprise.classList.remove("hidden");

  createHearts(60);
  createSparks(50);

  surprise.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});

// نجوم متحركة عند الضغط

document.addEventListener("click", (e) => {

  for (let i = 0; i < 3; i++) {

    const star = document.createElement("div");

    star.className = "spark";
    star.textContent = "✨";

    star.style.left = (e.clientX + Math.random() * 40 - 20) + "px";
    star.style.top = (e.clientY + Math.random() * 40 - 20) + "px";

    document.body.appendChild(star);

    setTimeout(() => star.remove(), 1000);
  }

});
