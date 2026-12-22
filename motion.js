(() => {
  if (calm || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const $ = (s) => document.querySelector(s),
    $$ = (s) => gsap.utils.toArray(s),
    root = document.documentElement;
  root.classList.add("fx");
  $$(".reveal").forEach((e) => e.classList.remove("reveal"));

  // split headline into letters (the gradient word stays whole)
  $$("h1 span").forEach((line) =>
    root.lang === "ar" ? line.classList.add("ch") :
    [...line.childNodes].forEach((n) => {
      if (n.nodeType !== 3) {
        n.classList.add("ch");
        return;
      }
      const f = document.createDocumentFragment();
      n.textContent.split(/( )/).forEach((w) => {
        if (!w) return;
        if (w === " ") return f.append(" ");
        const word = document.createElement("span");
        word.style.cssText = "display:inline-block;white-space:nowrap";
        [...w].forEach((c) => {
          const s = document.createElement("i");
          s.className = "ch";
          s.style.fontStyle = "normal";
          s.textContent = c;
          word.append(s);
        });
        f.append(word);
      });
      n.replaceWith(f);
    }),
  );

  // film-leader countdown, then the screen splits open
  const lead = document.createElement("div");
  lead.className = "leader";
  lead.setAttribute("aria-hidden", "true");
  lead.innerHTML = "<i></i><i></i><b>3</b>";
  document.body.append(lead);
  const num = lead.querySelector("b"),
    tl = gsap.timeline();
  [3, 2, 1].forEach((n, i) =>
    tl.call(() => (num.textContent = n), null, i * 0.45),
  );
  tl.to(num, { scale: 0, opacity: 0, duration: 0.3 }, 1.35)
    .to(
      ".leader i",
      { yPercent: (i) => (i ? 100 : -100), duration: 0.9, ease: "expo.inOut" },
      1.5,
    )
    .from("header", { opacity: 0, duration: 0.8 }, 2)
    .from(
      "h1 .ch",
      {
        opacity: 0,
        y: 90,
        rotationX: -100,
        scale: 1.6,
        filter: "blur(14px)",
        transformPerspective: 600,
        stagger: 0.035,
        duration: 1.1,
        ease: "expo.out",
      },
      1.8,
    )
    .from(
      ".kicker,.hint,.actions",
      { opacity: 0, y: 40, stagger: 0.12, duration: 0.8 },
      2.5,
    )
    .from(
      ".stage",
      { opacity: 0, scale: 0.4, y: 160, duration: 1.6, ease: "expo.out" },
      2.1,
    )
    .call(() => lead.remove());

  // hero drifts away, ring and marquee react to scroll speed
  gsap.to("h1", {
    yPercent: -45,
    scale: 0.85,
    opacity: 0.1,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
  const skew = gsap.quickTo(".strip", "skewX", { duration: 0.4 });
  ScrollTrigger.create({
    onUpdate: (s) => {
      const v = s.getVelocity();
      angle += v * 0.002;
      skew(gsap.utils.clamp(-25, 25, v / -90));
      gsap.delayedCall(0.15, () => skew(0));
    },
  });

  // horizontal "film reel" for the projects on large screens
  gsap.matchMedia().add("(min-width:851px) and (min-height:680px)", () => {
    root.classList.add("horizontal");
    const row = $(".projects"),
      dist = () => Math.max(0, row.scrollWidth - row.parentElement.clientWidth);
    const move = gsap.to(row, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: "#work",
        start: "top top",
        end: () => "+=" + dist(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    $$(".project").forEach((p) =>
      gsap.fromTo(
        p,
        { rotationY: 35, scale: 0.82, transformPerspective: 900 },
        {
          rotationY: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: p,
            containerAnimation: move,
            start: "left right",
            end: "left 55%",
            scrub: true,
          },
        },
      ),
    );
    return () => root.classList.remove("horizontal");
  });

  // section entrances
  const enter = (els, from, trigger) =>
    gsap.from(els, {
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.14,
      ...from,
      scrollTrigger: { trigger, start: "top 80%" },
    });
  $$(".heading,.about h2").forEach((h) => enter(h, { y: 80, skewY: 6 }, h));
  enter(".portrait", { clipPath: "inset(100% 0 0 0)", scale: 1.3 }, ".about");
  enter(".about-text", { y: 50, filter: "blur(10px)" }, ".about-text");
  enter(
    ".duo .card",
    {
      x: (i) => (i ? 160 : -160),
      rotationY: (i) => (i ? -30 : 30),
      transformPerspective: 900,
    },
    ".duo",
  );
  enter(".kit", { y: 140, rotationX: -70, transformPerspective: 700 }, ".quad");
  enter(".cta", { scale: 0.75, y: 100 }, ".cta");
  enter(".foot>*", { y: 40 }, "footer");

  // floating light particles in the hero
  const cv = document.createElement("canvas");
  cv.className = "sparks";
  cv.setAttribute("aria-hidden", "true");
  $(".hero").prepend(cv);
  const x = cv.getContext("2d"),
    dots = Array.from({ length: 70 }, () => [
      Math.random(),
      Math.random(),
      Math.random() * 2 + 0.4,
    ]);
  gsap.ticker.add(() => {
    if (scrollY > innerHeight) return;
    if (cv.width !== cv.clientWidth || cv.height !== cv.clientHeight) {
      cv.width = cv.clientWidth;
      cv.height = cv.clientHeight;
    }
    x.clearRect(0, 0, cv.width, cv.height);
    x.fillStyle = "#7fe3ff";
    dots.forEach((d) => {
      d[1] = (d[1] - d[2] * 0.0004 + 1) % 1;
      x.globalAlpha = d[2] / 4;
      x.beginPath();
      x.arc(d[0] * cv.width, d[1] * cv.height, d[2], 0, 7);
      x.fill();
    });
  });

  // cursor follower
  if (matchMedia("(hover:hover)").matches) {
    const c = document.createElement("div");
    c.className = "cursor";
    c.setAttribute("aria-hidden", "true");
    document.body.append(c);
    const cx = gsap.quickTo(c, "x", { duration: 0.25 }),
      cy = gsap.quickTo(c, "y", { duration: 0.25 });
    addEventListener("pointermove", (e) => {
      cx(e.clientX);
      cy(e.clientY);
      c.classList.toggle("play-mode", !!e.target.closest(".ring a,.project>a"));
    });
  }
  addEventListener("load", () => ScrollTrigger.refresh());
})();
