// ELEMENTS
const opening = document.getElementById("opening");
const website = document.getElementById("website");
const openButton = document.getElementById("openButton");

const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");
const musicText = document.getElementById("musicText");

// OPEN INVITATION
openButton.addEventListener("click", async () => {

  openButton.disabled = true;

  opening.classList.add("opening-out");

  // Reveal the invitation after the opening transition.
  window.setTimeout(() => {

    opening.hidden = true;
    website.hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });

    launchFireworks();

  }, 650);

  // Start MP4 music.
  try {

    await music.play();
    musicText.textContent = "PAUSE MUSIC";

  } catch (error) {

    musicText.textContent = "PLAY MUSIC";

  }

});

// MUSIC BUTTON
musicButton.addEventListener("click", async () => {

  if (music.paused) {

    try {

      await music.play();
      musicText.textContent = "PAUSE MUSIC";

    } catch (error) {

      musicText.textContent = "CHECK MP4 FILE";

    }

  } else {

    music.pause();
    musicText.textContent = "PLAY MUSIC";

  }

});

// COUNTDOWN
// Mehndi: 25 December 2026, 6 PM Pakistan time.

const eventTime =
  new Date("2026-12-25T18:00:00+05:00").getTime();

const countdownFields = {

  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")

};

function updateCountdown() {

  let remaining = Math.max(0, eventTime - Date.now());

  const days = Math.floor(remaining / 86400000);

  remaining %= 86400000;

  const hours = Math.floor(remaining / 3600000);

  remaining %= 3600000;

  const minutes = Math.floor(remaining / 60000);

  const seconds = Math.floor(
    (remaining % 60000) / 1000
  );

  countdownFields.days.textContent =
    String(days).padStart(2, "0");

  countdownFields.hours.textContent =
    String(hours).padStart(2, "0");

  countdownFields.minutes.textContent =
    String(minutes).padStart(2, "0");

  countdownFields.seconds.textContent =
    String(seconds).padStart(2, "0");

}

updateCountdown();

window.setInterval(updateCountdown, 1000);


// GOLD FIREWORKS
// Flowers are static background images. Only fireworks move.

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksStarted = false;


// RESIZE CANVAS
function resizeCanvas() {

  const dpr = Math.min(
    window.devicePixelRatio || 1,
    2
  );

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


// CREATE FIREWORK BURST
function burst(x, y) {

  const count = 85;

  for (let i = 0; i < count; i++) {

    const angle =
      (Math.PI * 2 * i) / count;

    const speed =
      1.2 + Math.random() * 3.2;

    particles.push({

      x: x,
      y: y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      life: 65 + Math.random() * 35,
      maxLife: 100,

      radius: 1 + Math.random() * 1.6,

      hue: 36 + Math.random() * 14

    });

  }

}


// ANIMATE FIREWORKS
function animate() {

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  particles = particles.filter(
    particle => particle.life > 0
  );

  for (const particle of particles) {

    particle.x += particle.vx;
    particle.y += particle.vy;

    particle.vy += 0.018;

    particle.vx *= 0.992;
    particle.vy *= 0.992;

    particle.life -= 1;

    ctx.globalAlpha = Math.max(
      0,
      particle.life / particle.maxLife
    );

    ctx.fillStyle =
      `hsl(${particle.hue}, 75%, 72%)`;

    ctx.beginPath();

    ctx.arc(
      particle.x,
      particle.y,
      particle.radius,
      0,
      Math.PI * 2
    );

    ctx.fill();

  }

  ctx.globalAlpha = 1;

  requestAnimationFrame(animate);

}

requestAnimationFrame(animate);


// FIREWORKS WHEN CARD OPENS — a gentle series of gold celebrations.
function launchFireworks() {
  if (fireworksStarted) return;
  fireworksStarted = true;

  const launch = () => {
    burst(
      window.innerWidth * (0.12 + Math.random() * 0.76),
      window.innerHeight * (0.08 + Math.random() * 0.38)
    );
  };

  // Several opening bursts, followed by a soft recurring celebration.
  [0, 260, 520, 900, 1250, 1650].forEach(delay => {
    window.setTimeout(launch, delay);
  });
  window.setInterval(launch, 2600);
}
