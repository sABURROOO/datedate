// script.js
(() => {
  const screenStart = document.getElementById("screenStart");
  const screenGame  = document.getElementById("screenGame");
  const screenVideo = document.getElementById("screenVideo");

  const startBtn = document.getElementById("startBtn");

  const maskedPhrase = document.getElementById("maskedPhrase");
  const secretInput  = document.getElementById("secretInput");
  const guessBtn     = document.getElementById("guessBtn");
  const hintBtn      = document.getElementById("hintBtn");
  const hintCountEl  = document.getElementById("hintCount");
  const feedback     = document.getElementById("feedback");
  const unlockStatus = document.getElementById("unlockStatus");
  const playBtn      = document.getElementById("playBtn");

  const video        = document.getElementById("video");
  const curtains     = document.getElementById("curtains");

  const overlay      = document.getElementById("overlay");
  const yesBtn       = document.getElementById("yesBtn");
  const noBtn        = document.getElementById("noBtn");

  const finalOverlay = document.getElementById("finalOverlay");
  const balloons     = document.getElementById("balloons");
  const music        = document.getElementById("music");

  const heartsLayer  = document.getElementById("heartsLayer");

  function activateScreen(target) {
    [screenStart, screenGame, screenVideo].forEach(s => s.classList.remove("is-active"));
    target.classList.add("is-active");
  }

  // Background hearts
  function createHeartParticle() {
    const el = document.createElement("div");
    el.style.position = "absolute";
    el.style.left = `${Math.random() * 100}vw`;
    el.style.top = `${110 + Math.random() * 20}vh`;
    el.style.opacity = `${0.10 + Math.random() * 0.16}`;
    el.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
    el.style.filter = "blur(0.2px)";

    const size = 14 + Math.random() * 22;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;

    const color = "rgba(255,255,255,0.9)";
    const svg = encodeURIComponent(`
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'>
        <path d='M16 29s-12-7.4-12-17A7 7 0 0 1 16 7a7 7 0 0 1 12 5c0 9.6-12 17-12 17z'
          fill='${color}'/>
      </svg>
    `);
    el.style.backgroundImage = `url("data:image/svg+xml,${svg}")`;
    el.style.backgroundSize = "contain";
    el.style.backgroundRepeat = "no-repeat";

    heartsLayer.appendChild(el);

    const driftX = (Math.random() * 60 - 30);
    const duration = 9000 + Math.random() * 5000;

    el.animate(
      [
        { transform: `translate(0,0) rotate(${Math.random()*20-10}deg)`, opacity: parseFloat(el.style.opacity) },
        { transform: `translate(${driftX}px, -140vh) rotate(${Math.random()*60-30}deg)`, opacity: 0 }
      ],
      { duration, easing: "linear" }
    );

    setTimeout(() => el.remove(), duration + 50);
  }
  for (let i = 0; i < 16; i++) createHeartParticle();
  setInterval(createHeartParticle, 450);

  // Secret phrase + hints
  const SECRET_PHRASE = "ნინუროს უყვარს საბურო";
  const HINTS = ["გიყვარვარ?", "ზედმეტსახელები", "ვინ ხარ შენ და ვინ ვარ მე?", "შენა ხარ ბოთე"];

  let hintIndex = 0;
  let solved = false;

  function normalize(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "")
      .trim();
  }

  function setFeedback(msg, type="info"){
    feedback.textContent = msg;
    feedback.dataset.type = type;
  }

  function setHintCount(){
    hintCountEl.textContent = `${hintIndex}/4`;
  }

  function maskPhrase(level){
    const w1 = "ნინუროს";
    const w2 = "უყვარს";
    const w3 = "საბურო";
    const maskWord = (w, n) => w.split("").map((ch,i)=> i<n ? ch : "•").join("");

    if (level <= 0) return "••••••• ••••• ••••••";
    if (level === 1) return `${maskWord(w1, 2)}•••• ••••• ••••••`;
    if (level === 2) return `${maskWord(w1, 2)}•••• ••••• ${maskWord(w3, 2)}•••`;
    if (level === 3) return `${maskWord(w1, 4)}••• ${w2} ${maskWord(w3, 3)}••`;
    return `ნინუროს უყვარს საბ•••`;
  }

  function unlock(){
    solved = true;
    unlockStatus.textContent = "გახსნილია";
    unlockStatus.classList.add("is-ok");
    playBtn.disabled = false;
    setFeedback("სწორია. ვიდეო გაიხსნა.", "ok");
    maskedPhrase.textContent = "ნინუროს უყვარს საბურო";
  }

  function checkGuess(){
    if (solved) return;

    const guess = normalize(secretInput.value);
    if (!guess){
      setFeedback("ჯერ ჩაწერე ფრაზა.", "bad");
      return;
    }

    if (guess === normalize(SECRET_PHRASE)) {
      unlock();
      return;
    }

    setFeedback("ჯერ არა. კიდევ სცადე.", "bad");
    secretInput.focus();
    secretInput.select();
  }

  function useHint(){
    if (solved) return;

    if (hintIndex < 4){
      hintIndex += 1;
      setHintCount();
      setFeedback(`მინიშნება ${hintIndex}: ${HINTS[hintIndex - 1]}`, "info");
      maskedPhrase.textContent = maskPhrase(hintIndex);

      if (hintIndex === 4 && !solved){
        setTimeout(() => {
          setFeedback("საიდუმლო ფრაზაა: ნინუროს უყვარს საბურო", "info");
          secretInput.value = "ნინუროს უყვარს საბურო";
          unlock();
        }, 450);
      }
    }
  }

  async function startCinema(){
    if (!solved){
      setFeedback("ჯერ გახსენი ფრაზა.", "bad");
      return;
    }

    activateScreen(screenVideo);

    overlay.style.display = "none";
    finalOverlay.style.display = "none";
    balloons.style.display = "none";
    balloons.innerHTML = "";

    resetNoTeleportState();

    curtains.classList.remove("is-open");
    requestAnimationFrame(() => setTimeout(() => curtains.classList.add("is-open"), 140));

    video.loop = false;
    video.controls = false;
    video.currentTime = 0;

    setTimeout(async () => {
      try { await video.play(); }
      catch { video.controls = true; }
    }, 350);
  }

  function onVideoEnded(){
    video.pause();
    resetNoTeleportState();

    // ✅ show overlay first, NO stays steady
    overlay.style.display = "flex";

    // ✅ DO NOT teleport here anymore (stays steady until cursor enters overlay)
  }

  // -----------------------
  // ✅ "არა" steady at first. Teleport ONLY after cursor enters overlay.
  // -----------------------
  let noTeleBusy = false;
  let noArmed = false; // <-- ONLY changes after cursor enters overlay

  const NO_JUMP_X = 220;
  const NO_JUMP_Y = 120;
  const NO_TRIGGER_RADIUS = 160;

  function resetNoTeleportState(){
    noTeleBusy = false;
    noArmed = false;           // <-- key change
    noBtn.style.opacity = "1";
    noBtn.style.pointerEvents = "auto";
    noBtn.style.transform = "";
  }

  function teleportNoRandom(){
    const x = (Math.random() * 2 - 1) * NO_JUMP_X;
    const y = (Math.random() * 2 - 1) * NO_JUMP_Y;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
  }

  function vanishTeleport(){
    if (!noArmed) return;       // <-- key change
    if (noTeleBusy) return;
    noTeleBusy = true;

    noBtn.style.opacity = "0";
    noBtn.style.pointerEvents = "none";

    setTimeout(() => {
      teleportNoRandom();
      noBtn.style.opacity = "1";
      noBtn.style.pointerEvents = "auto";
      noTeleBusy = false;
    }, 80);
  }

  function cursorNearNo(clientX, clientY){
    const r = noBtn.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    return Math.hypot(clientX - cx, clientY - cy) < NO_TRIGGER_RADIUS;
  }

  // Arm teleport only when cursor ENTERS overlay area
  overlay.addEventListener("pointerenter", () => {
    if (overlay.style.display !== "flex") return;
    noArmed = true;
  });

  overlay.addEventListener("pointermove", (e) => {
    if (overlay.style.display !== "flex") return;
    if (!noArmed) return;
    if (cursorNearNo(e.clientX, e.clientY)) vanishTeleport();
  }, { passive: true });

  noBtn.addEventListener("pointerenter", () => {
    if (overlay.style.display === "flex") vanishTeleport();
  });

  // Still impossible to click
  noBtn.addEventListener("pointerdown", (e) => {
    if (overlay.style.display !== "flex") return;
    e.preventDefault();
    e.stopPropagation();
    vanishTeleport();
  });

  noBtn.addEventListener("click", (e) => {
    if (overlay.style.display !== "flex") return;
    e.preventDefault();
    e.stopPropagation();
    vanishTeleport();
  });

  function celebrate(){
    overlay.style.display = "none";
    finalOverlay.style.display = "flex";

    balloons.style.display = "block";
    balloons.innerHTML = "";

    const colors = [
      "rgba(34,197,94,1)",
      "rgba(239,68,68,1)",
      "rgba(255,77,125,1)",
      "rgba(139,91,255,1)",
      "rgba(255,255,255,0.95)"
    ];

    const count = 34;
    for (let i = 0; i < count; i++){
      const b = document.createElement("div");
      b.className = "balloon";
      const fill = colors[Math.floor(Math.random() * colors.length)];
      b.style.backgroundImage = `url("${createBalloonSVG(fill)}")`;
      b.style.left = `${Math.random() * 100}vw`;
      b.style.animationDelay = `${Math.random() * 2.8}s`;
      b.style.width = `${26 + Math.random() * 24}px`;
      b.style.height = `${38 + Math.random() * 30}px`;
      balloons.appendChild(b);
    }

    if (music){
      music.currentTime = 0;
      music.play().catch(() => {});
    }
  }

  function createBalloonSVG(fill){
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 60">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${fill}" stop-opacity="0.95"/>
            <stop offset="1" stop-color="${fill}" stop-opacity="0.55"/>
          </linearGradient>
        </defs>
        <path d="M20 3c-9 0-16 7-16 16 0 14 16 28 16 28s16-14 16-28c0-9-7-16-16-16z" fill="url(#g)"/>
        <path d="M18 47h4l-2 6z" fill="rgba(255,255,255,0.25)"/>
        <path d="M13 14c2-5 6-8 11-8" stroke="rgba(255,255,255,0.35)" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
      </svg>
    `;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  // Events
  startBtn.addEventListener("click", () => {
    activateScreen(screenGame);
    setFeedback("", "info");
    secretInput.focus();
  });

  guessBtn.addEventListener("click", checkGuess);
  secretInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") checkGuess();
  });

  hintBtn.addEventListener("click", useHint);
  playBtn.addEventListener("click", startCinema);

  video.addEventListener("ended", onVideoEnded);

  yesBtn.addEventListener("click", celebrate);

  // init
  maskedPhrase.textContent = maskPhrase(0);
  hintCountEl.textContent = "0/4";
  unlockStatus.textContent = "დაკეტილია";
})();
