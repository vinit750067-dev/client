window.addEventListener("load", () => {

  const canvas = document.getElementById("goldenParticles");
  const ctx = canvas.getContext("2d");

  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  const particles = [];
  const COUNT = 100; // thoda zyada for visibility

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.size = Math.random() * 2.5 + 1;
      this.speedY = Math.random() * 0.8 + 0.4;
      this.alpha = Math.random() * 0.8 + 0.4;
    }

    update() {
      this.y += this.speedY;
      if (this.y > h) this.reset();
    }

  draw() {
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

  /* ✨ GOLDEN GLOW */
  ctx.shadowBlur = 10;
  ctx.shadowColor = "rgb(255, 60, 1)";

  ctx.fillStyle = `rgba(255, 200, 80, ${this.alpha})`;
  ctx.fill();
}

  }

  for (let i = 0; i < COUNT; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();

});

const canvas = document.getElementById("goldenParticles");
const ctx = canvas.getContext("2d");

let w, h;
function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const particles = [];
const COUNT = 80; // ✨ particles count

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.size = Math.random() * 2 + 1;
    this.speedY = Math.random() * 0.6 + 0.3;
    this.alpha = Math.random() * 0.6 + 0.3;
  }

  update() {
    this.y += this.speedY;
    if (this.y > h) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 180, 60, ${this.alpha})`;
    ctx.fill();
  }
}

for (let i = 0; i < COUNT; i++) {
  particles.push(new Particle());
}

function animate() {
  ctx.clearRect(0, 0, w, h);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}
animate();
// ================= REVEAL ON SCROLL =================

const revealElements = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right"
);

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 120;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

// Run on load
window.addEventListener("load", revealOnScroll);

// Run on scroll
window.addEventListener("scroll", revealOnScroll);

// ================= NAVBAR ACTIVE ON SCROLL =================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links li a");

function setActiveNav() {
  let scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 150;
    const sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + sectionId) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", setActiveNav);
window.addEventListener("load", setActiveNav);
// ================= SMOOTH SCROLL =================

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (!targetSection) return;

    const offset = 120; // 👈 navbar height adjust
    const targetPosition =
      targetSection.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  });
});

// tumhara purana JS code (particles, reveal, nav, etc.)

// 👇👇 YAHAN SE PASTE KARO 👇👇

// ================= CINEMATIC CUBE BLAST SEQUENCE =================
const cube = document.querySelector(".cube");
const product = document.getElementById("productLaunch");
const body = document.body;

// FLASH ELEMENT (auto create)
const flash = document.createElement("div");
flash.id = "flash";
document.body.appendChild(flash);

// DOUBLE CLICK EVENT
cube.addEventListener("dblclick", () => {
  if (cube.classList.contains("blast")) return;

  body.classList.add("slowmo");
  flash.classList.add("active");
  cube.classList.add("blast");

  createShockwave();
  shootEnergyBeam();

  setTimeout(() => {
    product.classList.add("active");
  }, 600);

  setTimeout(() => {
    body.classList.remove("slowmo");
    flash.classList.remove("active");
  }, 1500);
});

function createShockwave() {
  const wave = document.createElement("div");
  wave.className = "shockwave";

  const rect = cube.getBoundingClientRect();
  wave.style.left = rect.left + rect.width / 2 - 60 + "px";
  wave.style.top = rect.top + rect.height / 2 - 60 + "px";

  document.body.appendChild(wave);

  wave.animate(
    [
      { transform: "scale(0.3)", opacity: 1 },
      { transform: "scale(6)", opacity: 0 }
    ],
    { duration: 800, easing: "cubic-bezier(.2,.8,.2,1)" }
  );

  setTimeout(() => wave.remove(), 900);
}

function shootEnergyBeam() {
  const beam = document.createElement("div");
  beam.className = "energyBeam";

  const rect = cube.getBoundingClientRect();
  beam.style.left = rect.left + rect.width / 2 + "px";
  beam.style.top = rect.top + "px";

  document.body.appendChild(beam);
  setTimeout(() => beam.remove(), 900);
}
