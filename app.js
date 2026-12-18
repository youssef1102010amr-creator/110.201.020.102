
// تحديد عناصر الموقع

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const welcomeScreen = document.getElementById("welcomeScreen");
const mainContent = document.getElementById("mainContent");
const error = document.getElementById("error");


// كلمة السر الصحيحة

const correctPassword = "love";


// تسجيل الدخول

loginForm.addEventListener("submit", function(event) {

  // منع إعادة تحميل الصفحة
  event.preventDefault();

  // قراءة كلمة السر
  const enteredPassword = passwordInput.value.trim().toLowerCase();

  if (enteredPassword === correctPassword) {

    error.textContent = "";

    // إخفاء شاشة الدخول
    welcomeScreen.classList.add("hidden");

    // إظهار رسالة الحب
    mainContent.classList.remove("hidden");

    // تشغيل التأثيرات
    createHearts(50);
    createSparkles(40);

    // الانتقال للرسالة
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  } else {

    error.textContent = "كلمة السر غير صحيحة، حاولي تاني ❤️";

    passwordInput.value = "";
    passwordInput.focus();

  }

});


// إنشاء القلوب المتحركة

function createHearts(number) {

  const container = document.getElementById("hearts");

  for (let i = 0; i < number; i++) {

    const heart = document.createElement("div");

    heart.className = "heart";

    const heartTypes = ["❤️", "💗", "💕", "💖", "💘"];

    heart.textContent =
      heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
      (15 + Math.random() * 30) + "px";

    heart.style.animationDuration =
      (5 + Math.random() * 6) + "s";

    container.appendChild(heart);

    setTimeout(function() {
      heart.remove();
    }, 12000);

  }

}


// إنشاء اللمعات والنجوم

function createSparkles(number) {

  const container = document.getElementById("sparkles");

  for (let i = 0; i < number; i++) {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    const types = ["✨", "⭐", "💫"];

    sparkle.textContent =
      types[Math.floor(Math.random() * types.length)];

    sparkle.style.left = Math.random() * 100 + "vw";

    sparkle.style.top = Math.random() * 100 + "vh";

    sparkle.style.fontSize =
      (15 + Math.random() * 25) + "px";

    container.appendChild(sparkle);

    setTimeout(function() {
      sparkle.remove();
    }, 2000);

  }

}


// تأثيرات مستمرة في الخلفية

setInterval(function() {

  createHearts(3);
  createSparkles(2);

}, 1500);


// زر المفاجأة

const surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", function() {

  const surprise = document.getElementById("surprise");

  surprise.classList.remove("hidden");

  createHearts(60);
  createSparkles(50);

  surprise.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});
