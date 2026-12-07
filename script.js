const desktop = document.querySelector("#desktop");
const launch = document.querySelector("[data-launch]");
const clock = document.querySelector("#clock");
const computer = document.querySelector(".hero-computer");
const motion = document.querySelector("[data-motion]");

if (computer && motion) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;
  function updateMotion() {
    const artwork = computer.contentDocument?.documentElement;
    if (artwork?.localName !== "svg") return;
    artwork.classList.toggle("motion-off", paused);
    motion.hidden = reducedMotion.matches;
    motion.textContent = paused ? "Resume typing" : "Pause typing";
  }
  computer.addEventListener("load", updateMotion);
  reducedMotion.addEventListener("change", updateMotion);
  motion.addEventListener("click", () => {
    paused = !paused;
    updateMotion();
  });
  updateMotion();
}

if (desktop && launch && typeof desktop.showModal === "function") {
  let timer;
  const folders = [...desktop.querySelectorAll("[data-file]")];
  const panels = [...desktop.querySelectorAll("[data-panel]")];

  function showFolder(name) {
    for (const folder of folders) {
      folder.setAttribute("aria-pressed", String(folder.dataset.file === name));
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.panel !== name;
    }
  }

  function updateClock() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  launch.hidden = false;
  launch.addEventListener("click", () => {
    showFolder("welcome");
    desktop.showModal();
    updateClock();
    timer = setInterval(updateClock, 15000);
  });

  desktop.addEventListener("close", () => {
    clearInterval(timer);
    if (desktop.returnValue === "about") {
      const destination = document.querySelector("#about-title");
      history.pushState(null, "", "#about");
      destination.focus({ preventScroll: true });
      destination.scrollIntoView({ block: "start" });
    } else {
      launch.focus();
    }
    desktop.returnValue = "";
  });

  for (const folder of folders) {
    folder.addEventListener("click", () => showFolder(folder.dataset.file));
  }

  desktop.querySelector("[data-return]").addEventListener("click", event => {
    event.preventDefault();
    desktop.close("about");
  });
}
