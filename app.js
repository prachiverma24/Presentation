const slides = [
  { title: "Welcome", motion: "rise" },
  { title: "About Me", motion: "rise" },
  { title: "My Professional Journey", motion: "timeline" },
  { title: "My Technical Skills", motion: "skills" },
  { title: "Previous Experience", motion: "rise" },
  { title: "About Nextzen Softech", motion: "scale" },
  { title: "My Role & Responsibilities", motion: "rise" },
  { title: "Company Website: Project Overview", motion: "scale" },
  { title: "My Contributions to the Website", motion: "rise" },
  { title: "Technologies & Tools Used", motion: "skills" },
  { title: "Challenges & Solutions", motion: "challenge" },
  { title: "New Skills & Concepts Learned", motion: "rise" },
  { title: "Key Learnings & Takeaways", motion: "rise" },
  { title: "My Professional Growth", motion: "rise" },
  { title: "My Future Goals", motion: "rise" },
  { title: "Offer Letter", motion: "document" },
  { title: "My NavGurukul Journey", motion: "journey" },
  { title: "Learning to Lead and Overcome Challenges", motion: "journey" },
  { title: "Thank You", motion: "fade" },
];

const regionReveals = {
  2: { pieces: [
    { left: 4.5, top: 31, width: 43.5, height: 51, delay: 0, motion: "slide-left" },
    { left: 50, top: 37, width: 45, height: 12, delay: 180 },
    { left: 50, top: 49, width: 45, height: 7, delay: 340 },
    { left: 50, top: 56, width: 45, height: 7, delay: 500 },
    { left: 50, top: 63, width: 45, height: 7, delay: 660 },
    { left: 50, top: 70, width: 45, height: 9, delay: 820, motion: "highlight" },
  ] },
  3: { pieces: [
    { left: 4, top: 3, width: 92, height: 34, delay: 0 },
    { left: 4.5, top: 41, width: 21.5, height: 44, delay: 180 },
    { left: 27.8, top: 43, width: 21.5, height: 39, delay: 440 },
    { left: 50.5, top: 39, width: 21.5, height: 46, delay: 700 },
    { left: 73.5, top: 41, width: 22.5, height: 43, delay: 960 },
    { left: 6.3, top: 45, width: 16.8, height: 8, delay: 450, motion: "highlight" },
    { left: 29.2, top: 46.5, width: 16.5, height: 8, delay: 710, motion: "highlight" },
    { left: 52.2, top: 42.8, width: 19, height: 8, delay: 970, motion: "highlight" },
    { left: 75.1, top: 45, width: 18, height: 10, delay: 1230, motion: "highlight" },
  ] },
  4: { axis: "x", count: 4, interval: 100 },
  5: { axis: "x", count: 3, interval: 140 },
  7: { axis: "x", count: 3, interval: 120 },
  10: { axis: "x", count: 4, interval: 100 },
  11: { axis: "x", count: 2, interval: 650 },
  12: { axis: "y", count: 3, interval: 140 },
  13: { axis: "y", count: 3, interval: 140 },
  14: { axis: "y", count: 3, interval: 140 },
  15: { axis: "y", count: 3, interval: 140 },
};

const stage = document.querySelector("#stage");
const image = document.querySelector("#slide-image");
const currentLabel = document.querySelector("#slide-current");
const titleLabel = document.querySelector("#slide-title");
const range = document.querySelector("#slide-range");
const motionLine = document.querySelector("#motion-line");
const slideIconPop = document.querySelector("#slide-icon-pop");
const particles = document.querySelector("#rose-particles");
const autoplayButton = document.querySelector("#autoplay");
const total = slides.length;

let activeSlide = 0;
let autoplayTimer = 0;
let curtainTimer = 0;
let revealTimer = 0;
let pointerStart = null;

range.max = String(total);

function padded(value) {
  return String(value).padStart(2, "0");
}

function updateSlide(index, direction = 1) {
  const next = Math.max(0, Math.min(total - 1, index));
  if (next === activeSlide && image.dataset.ready === "true") return;

  window.clearTimeout(revealTimer);
  stage.classList.remove("layer-reveal");
  stage.querySelectorAll(".image-fragment").forEach((fragment) => fragment.remove());
  image.style.opacity = "";

  activeSlide = next;
  const slide = slides[activeSlide];
  image.className = regionReveals[activeSlide + 1]
    ? "slide-image has-region-reveal"
    : `slide-image enter--${slide.motion}`;
  image.src = activeSlide === 0
    ? "assets/slide-01-clean.png"
    : activeSlide === 2
      ? "assets/slide-03-clean.png"
      : activeSlide === 8
        ? "assets/slide-09-no-services.png"
        : `assets/slide-${padded(activeSlide + 1)}.png`;
  image.alt = `Slide ${activeSlide + 1}: ${slide.title}. Original slide artwork.`;
  image.dataset.ready = "true";
  image.style.setProperty("--direction", direction < 0 ? "-1" : "1");
  stage.classList.toggle("first-slide", activeSlide === 0);
  stage.classList.toggle("about-glow", activeSlide === 1);
  stage.classList.toggle("timeline-slide", activeSlide === 2);
  stage.classList.toggle("future-slide", activeSlide === 14);
  stage.classList.toggle("offer-slide", activeSlide === 15);
  addRegionReveal(activeSlide + 1);

  currentLabel.textContent = padded(activeSlide + 1);
  titleLabel.textContent = slide.title;
  range.value = String(activeSlide + 1);
  range.style.setProperty("--progress", `${(activeSlide / (total - 1)) * 100}%`);

  motionLine.classList.remove("is-drawing");
  if ([2, 14, 15].includes(activeSlide)) {
    void motionLine.offsetWidth;
    motionLine.classList.add("is-drawing");
  }
  popSlideIcon();

  particles.classList.toggle("is-visible", activeSlide === 18);
  document.title = `${slide.title} | Prachi Verma`;
}

function addRegionReveal(slideNumber) {
  const reveal = regionReveals[slideNumber];
  if (!reveal) return;

  stage.classList.add("layer-reveal");
  image.style.opacity = "0.12";
  const pieces = reveal.pieces ?? Array.from({ length: reveal.count }, (_, piece) => {
    const start = (piece / reveal.count) * 100;
    const end = ((piece + 1) / reveal.count) * 100;
    return reveal.axis === "x"
      ? { left: start, top: 0, width: end - start, height: 100, delay: piece * reveal.interval }
      : { left: 0, top: start, width: 100, height: end - start, delay: piece * reveal.interval };
  });
  const fragmentLayer = document.createDocumentFragment();
  for (const piece of pieces) {
    const fragment = image.cloneNode();
    const right = 100 - piece.left - piece.width;
    const bottom = 100 - piece.top - piece.height;
    fragment.removeAttribute("id");
    fragment.removeAttribute("alt");
    fragment.setAttribute("aria-hidden", "true");
    fragment.className = `image-fragment${piece.motion ? ` fragment-${piece.motion}` : ""}`;
    fragment.style.setProperty("--delay", `${piece.delay}ms`);
    fragment.style.clipPath = `inset(${piece.top}% ${right}% ${bottom}% ${piece.left}%)`;
    fragmentLayer.append(fragment);
  }
  stage.append(fragmentLayer);

  const totalDelay = Math.max(...pieces.map((piece) => piece.delay)) + 520;
  revealTimer = window.setTimeout(() => {
    image.style.opacity = "1";
    revealTimer = window.setTimeout(() => {
      stage.querySelectorAll(".image-fragment").forEach((fragment) => fragment.remove());
      stage.classList.remove("layer-reveal");
      image.style.opacity = "";
    }, 450);
  }, totalDelay);
}

function moveBy(amount) {
  const target = activeSlide + amount;
  if (target < 0 || target >= total) return;
  updateSlide(target, amount);
}

function stopAutoplay() {
  window.clearInterval(autoplayTimer);
  autoplayTimer = 0;
  autoplayButton.setAttribute("aria-pressed", "false");
  autoplayButton.setAttribute("aria-label", "Start automatic presentation");
  autoplayButton.title = "Play presentation";
}

function startAutoplay() {
  stopAutoplay();
  autoplayButton.setAttribute("aria-pressed", "true");
  autoplayButton.setAttribute("aria-label", "Pause automatic presentation");
  autoplayButton.title = "Pause presentation";
  autoplayTimer = window.setInterval(() => {
    if (activeSlide >= total - 1) {
      stopAutoplay();
      return;
    }
    moveBy(1);
  }, 7000);
}

function replayCurtains() {
  stage.classList.remove("curtains-open");
  stage.classList.remove("curtains-opening");
  void stage.offsetWidth;
  stage.classList.add("curtains-opening");
  window.clearTimeout(curtainTimer);
  curtainTimer = window.setTimeout(() => {
    stage.classList.remove("curtains-opening");
    stage.classList.add("curtains-open");
  }, 2500);
}

function createParticles() {
  const colors = ["#F1C5D8", "#D98BAE"];
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 17; index += 1) {
    const particle = document.createElement("span");
    particle.className = "rose-particle";
    particle.style.setProperty("--x", `${6 + Math.random() * 88}%`);
    particle.style.setProperty("--size", `${2 + Math.random() * 4}px`);
    particle.style.setProperty("--color", colors[index % colors.length]);
    particle.style.setProperty("--alpha", `${0.12 + Math.random() * 0.2}`);
    particle.style.setProperty("--duration", `${8 + Math.random() * 9}s`);
    particle.style.setProperty("--delay", `${-Math.random() * 16}s`);
    fragment.append(particle);
  }
  particles.append(fragment);
}

function createSilverGlints() {
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < 24; index += 1) {
    const glint = document.createElement("span");
    glint.className = "silver-glint";
    glint.style.setProperty("--x", `${4 + Math.random() * 92}%`);
    glint.style.setProperty("--y", `${5 + Math.random() * 88}%`);
    glint.style.setProperty("--size", `${1 + Math.random() * 1.6}px`);
    glint.style.setProperty("--dx", `${-14 + Math.random() * 28}px`);
    glint.style.setProperty("--dy", `${-18 + Math.random() * 36}px`);
    glint.style.setProperty("--peak", `${0.2 + Math.random() * 0.18}`);
    glint.style.setProperty("--duration", `${7 + Math.random() * 11}s`);
    glint.style.setProperty("--delay", `${-Math.random() * 15}s`);
    fragment.append(glint);
  }
  document.querySelector("#silver-dust").append(fragment);
}

function popSlideIcon() {
  slideIconPop.classList.remove("is-popping");
  void slideIconPop.offsetWidth;
  slideIconPop.classList.add("is-popping");
}

document.querySelector("#previous").addEventListener("click", () => moveBy(-1));
document.querySelector("#next").addEventListener("click", () => moveBy(1));
document.querySelector("#restart").addEventListener("click", () => {
  stopAutoplay();
  updateSlide(0, -1);
  replayCurtains();
});

autoplayButton.addEventListener("click", () => {
  if (autoplayTimer) stopAutoplay();
  else startAutoplay();
});

range.addEventListener("input", (event) => updateSlide(Number(event.currentTarget.value) - 1));

document.querySelector("#fullscreen").addEventListener("click", async () => {
  if (!document.fullscreenElement) {
    await document.querySelector("#presentation").requestFullscreen?.();
  } else {
    await document.exitFullscreen?.();
  }
});

document.addEventListener("fullscreenchange", () => {
  const button = document.querySelector("#fullscreen");
  const isFullscreen = Boolean(document.fullscreenElement);
  button.setAttribute("aria-label", isFullscreen ? "Exit fullscreen" : "Enter fullscreen");
  button.title = isFullscreen ? "Exit fullscreen" : "Fullscreen";
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
    event.preventDefault();
    moveBy(1);
  } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    moveBy(-1);
  } else if (event.key === "Home") {
    stopAutoplay();
    updateSlide(0, -1);
    replayCurtains();
  } else if (event.key === "End") {
    updateSlide(total - 1);
  } else if (event.key.toLowerCase() === "f") {
    document.querySelector("#fullscreen").click();
  } else if (event.key === "Escape") {
    stopAutoplay();
  }
});

stage.addEventListener("pointerdown", (event) => {
  pointerStart = { x: event.clientX, y: event.clientY };
});

stage.addEventListener("pointerup", (event) => {
  if (!pointerStart) return;
  const deltaX = event.clientX - pointerStart.x;
  const deltaY = event.clientY - pointerStart.y;
  if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) moveBy(deltaX < 0 ? 1 : -1);
  pointerStart = null;
});

createParticles();
createSilverGlints();
popSlideIcon();
range.style.setProperty("--progress", "0%");
window.setTimeout(replayCurtains, 220);