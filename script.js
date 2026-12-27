const friends = [
  { name: "مار", message: "كل سنة وانتي أجمل حاجة في يومنا، يا آية 🎀" },
  { name: "سلمي", message: "عايزة أشوف ضحكتك دايمًا، كل سنة وانتي طيبة يا آية 🌸" },
  { name: "ميار", message: "Happy birthday يا آية! كل سنة وانتي حاجة حلوة وخفة دم 🎉" },
  { name: "اسراء", message: "كل سنة وانتي طيبة يا آية، واتمني لك سنة مليانة نجاح 💗" },
  { name: "a", message: "يا صاحبتي الحلوة، كل سنة وانتي فرحة لقلوبنا ✨" },
  { name: "jxe", message: "كل سنة وانتي طيبة يا آية، وربنا يديم ضحكتك 🧁" },
  { name: "سلمى", message: "عيد ميلاد سعيد لي أحلى آية، كل سنة وانتي ناجحة 🌷" },
  { name: "ميسا", message: "كل سنة وانتي طيبة يا آية، ويومك يكون أحلى من كل اللي قبله 🎊" },
  { name: "سما", message: "أتمني لك سنة كلها مفاجآت حلوة وصحبتنا دايمًا يا آية ⭐" },
  { name: "سين", message: "كل سنة وانتي طيبة يا قمرنا، ربنا يحفظك دايمًا 🎈" },
  { name: "داليدا", message: "سنة جديدة من الحكايات الحلوة تنتظرك يا آية 💐" },
  { name: "داليا", message: "كل سنة وانتي طيبة يا آية، وقلبك دايمًا happy 🦋" },
  { name: "بيسو", message: "هناكل كيك ونضحك كتير، كل سنة وانتي طيبة يا آية 🍰" },
  { name: "طائه سلبيه", message: "كل سنة وانتي طيبة يا آية، وربنا يديم فرحتك وضحكتك 🌟" },
  { name: "عمار", message: "كل سنة وانتي طيبة يا آية، سنة جديدة كلها لحظات حلوة 🎁" },
  { name: "Bam", message: "Happy Birthday Ayah! Wishing you a beautiful year ahead ✨" },
  { name: "لويد", message: "كل سنة وانتي طيبة يا آية، ربنا يديم ابتسامتك دايمًا 🎈" },
  { name: "محمد", message: "عيد ميلاد سعيد يا آية، سنة كلها نجاح وأحلى ذكريات 🎉" },
  { name: "زينهم", message: "كل سنة وانتي طيبة يا آية، وحققي كل اللي نفسك فيه 🌠" },
  { name: "احمد سيد", message: "كل سنة وانتي طيبة يا آية، سنة سعيدة مليانة فرح ونجاح 🎊" },
  { name: "لمبه", message: "Happy birthday يا آية! كل سنة وانتي أجمل وأحلى نور لصحباتك 💡" },
  { name: "مينص", message: "كل سنة وانتي طيبة يا آية، ويوم ميلادك يكون بداية أحلى سنة لك 🎂" },
  { name: "رضوان", message: "كل سنة وانتي طيبة يا آية، ربنا يديم ضحكتك ويسعدك دايمًا 🌟" },
  { name: "باسل", message: "عيد ميلاد سعيد يا آية، أتمني لك سنة كلها مغامرات حلوة ونجاحات 🚀" }
];

const icons = ["🎀", "🌸", "🎉", "💗", "✨", "🧁", "🌷", "🎊", "⭐", "🎈", "💐", "🦋", "🍰"];
const colors = ["#ff9db4", "#ffc96b", "#9ed3d2", "#c7a8da", "#f29bab", "#9fc5a5", "#efb45b", "#a9bdd8", "#daa0b5", "#8ed1b2", "#d0a3e3", "#f5b36b", "#ed8d9d", "#92b7ff", "#ffb38a", "#8fd9c8", "#d9b1ef", "#f3a6c1", "#f2cf63", "#82c99a", "#ff9696", "#76c5db", "#e7a65c", "#b49ee8"];

const messageGrid = document.getElementById("messageGrid");

const balloonSky = document.getElementById("balloonSky");
const balloonPalette = ["#ff7797", "#ffd166", "#70c1b3", "#a78bfa", "#f4a261", "#8ecae6"];

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  balloonPalette.forEach((color, index) => {
    const balloon = document.createElement("span");
    balloon.className = "floating-balloon";
    balloon.style.setProperty("--balloon-color", color);
    balloon.style.setProperty("--left", `${7 + index * 15}%`);
    balloon.style.setProperty("--size", `${42 + (index % 3) * 8}px`);
    balloon.style.setProperty("--duration", `${17 + (index % 5) * 3}s`);
    balloon.style.setProperty("--delay", `${-index * 3.2}s`);
    balloonSky.appendChild(balloon);
  });
}

function launchCardBurst(card) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const rect = card.getBoundingCenterRect?.();
  const cardRect = card.getBoundingClientRect();
  const centerX = rect ? rect.x : cardRect.left + cardRect.width / 2;
  const centerY = rect ? rect.y : cardRect.top + cardRect.height / 2;
  const burstColors = [getComputedStyle(card).getPropertyValue("--card-tint").trim(), "#ffd166", "#ffffff", "#70c1b3", "#a78bfa"];

  for (let i = 0; i < 12; i++) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 12;
    const distance = 38 + (i % 3) * 12;
    particle.className = "color-burst";
    particle.style.left = `${centerX}px`;
    particle.style.top = `${centerY}px`;
    particle.style.setProperty("--burst-color", burstColors[i % burstColors.length]);
    particle.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove());
  }
}

friends.forEach((friend, index) => {
  const card = document.createElement("article");
  card.className = "message-card";
  card.style.setProperty("--card-tint", colors[index % colors.length]);
  card.style.setProperty("--card-bg", `${colors[index % colors.length]}18`);
  const creatorBadge = friend.name === "سلمي"
    ? '<span class="creator-badge">The Creator</span>'
    : "";
  card.innerHTML = `
    <div class="friend-name"><i>${icons[index % icons.length]}</i><span>${friend.name}</span>${creatorBadge}</div>
    <p>${friend.message}</p>
  `;
  card.addEventListener("pointerenter", () => launchCardBurst(card));
  messageGrid.appendChild(card);
});

function updateCountdown() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 28, 0, 0, 0);
  if (now > target) target = new Date(now.getFullYear() + 1, 11, 28, 0, 0, 0);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const confettiContainer = document.getElementById("confetti");
function launchConfetti(amount = 70) {
  const colors = ["#ff7797", "#ffd166", "#70c1b3", "#a78bfa", "#f4a261", "#ffffff"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--duration", `${2.5 + Math.random() * 2.5}s`);
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.animationDelay = `${Math.random() * .7}s`;
    confettiContainer.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

setTimeout(() => launchConfetti(45), 700);

const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
const muteButton = document.getElementById("muteButton");
const volumeSlider = document.getElementById("volumeSlider");
const welcomeScreen = document.getElementById("welcomeScreen");
const openBirthday = document.getElementById("openBirthday");
const backgroundMusic = new Audio("birthday-song.mp3");
backgroundMusic.loop = true;
backgroundMusic.preload = "metadata";
backgroundMusic.volume = Number(volumeSlider.value) / 100;
let isPlaying = false;

volumeSlider.addEventListener("input", () => {
  backgroundMusic.volume = Number(volumeSlider.value) / 100;
  if (backgroundMusic.volume === 0) {
    muteButton.textContent = "🔇";
    muteButton.setAttribute("aria-pressed", "true");
  } else {
    muteButton.textContent = "🔊";
    muteButton.setAttribute("aria-pressed", "false");
  }
});

muteButton.addEventListener("click", () => {
  const shouldMute = !backgroundMusic.muted;
  backgroundMusic.muted = shouldMute;
  muteButton.textContent = shouldMute ? "🔇" : "🔊";
  muteButton.setAttribute("aria-pressed", String(shouldMute));
  muteButton.setAttribute("aria-label", shouldMute ? "تشغيل الصوت" : "كتم الصوت");
});

async function playBirthdayMusic() {
  try {
    await backgroundMusic.play();
    isPlaying = true;
    musicButton.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "إيقاف الموسيقى";
    launchConfetti(35);
  } catch (error) {
    musicLabel.textContent = "اضغط لتشغيل الموسيقى";
  }
}

musicButton.addEventListener("click", async () => {
  if (!isPlaying) {
    await playBirthdayMusic();
  } else {
    backgroundMusic.pause();
    isPlaying = false;
    musicButton.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "تشغيل الموسيقى";
  }
});

openBirthday.addEventListener("click", async () => {
  welcomeScreen.classList.add("is-open");
  await playBirthdayMusic();
  launchConfetti(100);
});
