(() => {
  const nav = document.querySelector(".nav");
  const burger = document.querySelector(".nav-burger");
  const drawer = document.querySelector("#drawer");
  const year = document.querySelector("#year");

  if (year) year.textContent = String(new Date().getFullYear());

  const onScroll = () => {
    if (nav) nav.classList.toggle("is-thin", window.scrollY > 10);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (burger && drawer) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      if (open) drawer.setAttribute("hidden", "");
      else drawer.removeAttribute("hidden");
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        drawer.setAttribute("hidden", "");
      });
    });
  }

  const targets = document.querySelectorAll(
    ".metric, .timeline > li, .signal-list li, .edu, .toolkit > div"
  );

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add("is-in"));
  }
})();
