(() => {
  const $ = (id) => document.getElementById(id),
    root = document.documentElement,
    theme = $("theme"),
    menu = $("menu"),
    nav = $("navlinks");
  const moon =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z"/></svg>',
    sun =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>';
  function paintTheme() {
    const d = root.dataset.theme === "dark";
    theme.innerHTML = d ? sun : moon;
    theme.setAttribute(
      "aria-label",
      d ? "Switch to light theme" : "Switch to dark theme",
    );
    theme.setAttribute("aria-pressed", String(d));
  }
  paintTheme();
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    paintTheme();
  };
  const hamburgerIcon =
      '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    closeIcon =
      '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  function closeMenu() {
    nav.classList.remove("open");
    menu.innerHTML = hamburgerIcon;
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
  }
  menu.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = nav.classList.toggle("open");
    menu.innerHTML = open ? closeIcon : hamburgerIcon;
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation",
    );
  });
  nav
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (
      nav.classList.contains("open") &&
      !e.target.closest("#navlinks") &&
      !e.target.closest("#menu")
    ) {
      closeMenu();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
    }
  });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
  } else
    document
      .querySelectorAll(".reveal")
      .forEach((e) => e.classList.add("visible"));
  setTimeout(
    () => document.querySelectorAll(".loader").forEach((e) => e.remove()),
    1100,
  );
  let tick = false;
  const links = [...nav.querySelectorAll("a")];
  function scrollUI() {
    const y = window.scrollY,
      max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.width = (max > 0 ? (100 * y) / max : 0) + "%";
    if (!reduced.matches && innerWidth > 900) {
      $("visualInner").style.setProperty(
        "--scroll-shift",
        Math.min(32, y * 0.055) + "px",
      );
    } else {
      $("visualInner").style.setProperty("--scroll-shift", "0px");
    }
    $("backtop").classList.toggle("show", y > 650);
    let current = "";
    links.forEach((a) => {
      const s = document.querySelector(a.getAttribute("href"));
      if (s && s.getBoundingClientRect().top <= innerHeight * 0.35)
        current = a.getAttribute("href");
    });
    links.forEach((a) => {
      const active = a.getAttribute("href") === current;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    tick = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!tick) {
        requestAnimationFrame(scrollUI);
        tick = true;
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", scrollUI);
  scrollUI();
  $("backtop").onclick = () =>
    window.scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" });
  const vis = $("heroVisual"),
    inner = $("visualInner"),
    hero = vis.closest(".hero-panel");
  let targetX = 0,
    targetY = 0,
    currentX = 0,
    currentY = 0,
    motionFrame = 0;
  function animateDepth() {
    motionFrame = 0;
    if (reduced.matches) return;
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    inner.style.setProperty("--rx", (-currentY * 17).toFixed(2) + "deg");
    inner.style.setProperty("--ry", (currentX * 21).toFixed(2) + "deg");
    inner.style.setProperty("--dx", (currentX * 11).toFixed(2) + "px");
    inner.style.setProperty("--dy", (currentY * 8).toFixed(2) + "px");
    vis.style.setProperty("--glow-x", currentX * 45 + "px");
    vis.style.setProperty("--glow-y", currentY * 45 + "px");
    hero.style.setProperty("--grid-x", currentX * 14 + "px");
    hero.style.setProperty("--grid-y", currentY * 14 + "px");
    if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.002)
      motionFrame = requestAnimationFrame(animateDepth);
  }
  function queueDepth() {
    if (!motionFrame) motionFrame = requestAnimationFrame(animateDepth);
  }
  hero.addEventListener("pointermove", (e) => {
    if (reduced.matches || e.pointerType === "touch") return;
    const r = hero.getBoundingClientRect();
    targetX = (e.clientX - r.left) / r.width - 0.5;
    targetY = (e.clientY - r.top) / r.height - 0.5;
    queueDepth();
  });
  hero.addEventListener("pointerleave", () => {
    targetX = targetY = 0;
    queueDepth();
  });
  document.querySelectorAll(".member,.feature").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (reduced.matches || e.pointerType === "touch") return;
      let r = card.getBoundingClientRect();
      card.style.setProperty(
        "--card-rx",
        -((e.clientY - r.top) / r.height - 0.5) * 7 + "deg",
      );
      card.style.setProperty(
        "--card-ry",
        ((e.clientX - r.left) / r.width - 0.5) * 8 + "deg",
      );
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--card-rx", "0deg");
      card.style.setProperty("--card-ry", "0deg");
    });
  });
  const copyButton = $("copyEmail");
  if (copyButton)
    copyButton.addEventListener("click", async () => {
      const address = "vishnuvardhanvn27@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(address);
        } else {
          const field = document.createElement("textarea");
          field.value = address;
          field.style.position = "fixed";
          field.style.opacity = "0";
          document.body.append(field);
          field.select();
          const copied = document.execCommand("copy");
          field.remove();
          if (!copied) throw Error("Copy unavailable");
        }
        $("copyStatus").textContent = "Email copied";
      } catch (e) {
        $("copyStatus").textContent = "Select email to copy manually.";
      }
      setTimeout(() => ($("copyStatus").textContent = ""), 4000);
    });
  const fmt = (n) => Math.round(n).toLocaleString("en-IN") + " L";
  function update() {
    const s = +$("storage").value,
      r = +$("recharge").value,
      d = +$("demand").value;
    const budget = Math.floor((s + r) * 0.8),
      used = Math.min(budget, d),
      coverage = d ? Math.round((used / d) * 100) : 100;
    $("storageVal").textContent = fmt(s);
    $("rechargeVal").textContent = fmt(r);
    $("demandVal").textContent = fmt(d);
    $("budget").textContent = fmt(budget);
    $("coverage").textContent = d ? coverage + "%" : "N/A";
    $("condition").textContent = !d
      ? "NO DEMAND"
      : coverage >= 100
        ? "DEMAND MET"
        : coverage >= 65
          ? "CONSTRAINED"
          : "SCARCITY";
    const a = Math.floor(used * 0.4),
      b = Math.floor(used * 0.35),
      c = used - a - b;
    [
      ["a", a, 0.4],
      ["b", b, 0.35],
      ["c", c, 0.25],
    ].forEach(([id, n, share]) => {
      $(id + "Val").textContent = fmt(n);
      $(id + "Bar").style.width =
        (d ? Math.min(100, (n / (d * share)) * 100) : 0) + "%";
    });
    const level = Math.min(1, Math.max(0, (s + r - used) / 13000)),
      y = 260 - 190 * level;
    $("waterRect").setAttribute("y", y);
    $("waterRect").setAttribute("height", 260 - y);
    $("waterLine").setAttribute("d", `M155 ${y}H285`);
  }
  ["storage", "recharge", "demand"].forEach((id) =>
    $(id).addEventListener("input", update),
  );
  $("reset").onclick = () => {
    $("storage").value = 5000;
    $("recharge").value = 1000;
    $("demand").value = 6000;
    update();
  };
  update();
})();
