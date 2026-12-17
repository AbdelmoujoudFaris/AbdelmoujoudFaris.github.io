(() => {
  "use strict";

  const burger = document.getElementById("lp-nav-burger");
  const nav = document.getElementById("lp-nav");
  const navLinks = document.getElementById("lp-nav-links");
  const dropdown = document.querySelector(".lp-nav__dropdown");
  const dropdownToggle = document.getElementById("nav-activities-toggle");

  if (burger && nav && navLinks) {
    const closeMenu = () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      if (dropdown && dropdownToggle) {
        dropdown.classList.remove("is-open");
        dropdownToggle.setAttribute("aria-expanded", "false");
      }
    };
    burger.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(isOpen));
      if (!isOpen && dropdown && dropdownToggle) {
        dropdown.classList.remove("is-open");
        dropdownToggle.setAttribute("aria-expanded", "false");
      }
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1180) closeMenu();
    });
    document.addEventListener("click", (e) => {
      if (window.innerWidth <= 1180 && nav.classList.contains("is-open") && !nav.contains(e.target) && !burger.contains(e.target)) {
        closeMenu();
      }
    });
  }

  if (dropdown && dropdownToggle) {
    dropdownToggle.addEventListener("click", (e) => {
      const mobile = window.innerWidth <= 1180;
      if (mobile) {
        e.preventDefault();
        const isOpen = dropdown.classList.toggle("is-open");
        dropdownToggle.setAttribute("aria-expanded", String(isOpen));
      }
    });
    document.addEventListener("click", (e) => {
      if (window.innerWidth > 1180 && !dropdown.contains(e.target)) {
        dropdown.classList.remove("is-open");
        dropdownToggle.setAttribute("aria-expanded", "false");
      }
    });
    dropdown.querySelectorAll(".lp-nav__submenu a").forEach((link) => {
      link.addEventListener("click", () => {
        dropdown.classList.remove("is-open");
        dropdownToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Logo lightbox
  const lightbox = document.createElement("div");
  lightbox.className = "lp-lightbox";
  lightbox.hidden = true;
  lightbox.innerHTML = '<div class="lp-lightbox__backdrop" data-close></div><div class="lp-lightbox__dialog" role="dialog" aria-modal="true" aria-label="Logo preview"><button type="button" class="lp-lightbox__close" data-close aria-label="Close">&times;</button><img id="lp-lightbox-img" alt="" /></div>';
  document.body.appendChild(lightbox);
  const lightboxImg = lightbox.querySelector("#lp-lightbox-img");
  const closeLightbox = () => { lightbox.hidden = true; lightboxImg.src = ""; document.body.style.overflow = ""; };
  document.querySelectorAll(".lp-timeline__logo").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || "Logo";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });
  lightbox.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeLightbox));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lightbox.hidden) closeLightbox(); });

  // Scroll-spy
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const links = Array.from(document.querySelectorAll(".lp-nav__link[data-nav-id]"));
  if (sections.length && links.length && "IntersectionObserver" in window) {
    const byId = new Map(links.map((l) => [l.dataset.navId, l]));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove("is-active"));
          const link = byId.get(entry.target.id);
          if (link) link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });
    sections.forEach((s) => { if (byId.has(s.id)) obs.observe(s); });
  }

  // Publication filters (publications page)
  const filterBtns = Array.from(document.querySelectorAll('[data-pub-filter]'));
  const pubItems = Array.from(document.querySelectorAll('.lp-pub[data-year]'));
  if (filterBtns.length && pubItems.length) {
    filterBtns.forEach((btn) => btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-pub-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      pubItems.forEach((item) => {
        const show = f === 'all' || item.getAttribute('data-year') === f;
        item.style.display = show ? '' : 'none';
      });
    }));
  }

  // 3Dmol viewer (public PDB only; no confidential structures)
  const viewerEl = document.getElementById("lp-mol-viewer");
  if (viewerEl && window.$3Dmol) {
    try {
      const viewer = $3Dmol.createViewer(viewerEl, { backgroundColor: "white" });
      $3Dmol.download("pdb:3LXK", viewer, {}, function () {
        viewer.setStyle({}, { cartoon: { color: "spectrum" } });
        viewer.setStyle({ hetflag: true }, { stick: { radius: 0.2, colorscheme: "magentaCarbon" } });
        viewer.zoomTo();
        viewer.render();
        viewer.spin("y", 0.5);
      });
      const setBg = () => {
        const dark = document.documentElement.getAttribute("data-theme") === "dark";
        viewer.setBackgroundColor(dark ? "#1c1a1b" : "#fcfafa");
        viewer.render();
      };
      setBg();
      const obsTheme = new MutationObserver(setBg);
      obsTheme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      viewerEl.addEventListener("mouseenter", () => viewer.spin(false));
      viewerEl.addEventListener("mouseleave", () => viewer.spin("y", 0.5));
    } catch (e) {
      viewerEl.innerHTML = '<div style="padding:24px;color:#6B7280;font-size:0.9rem;text-align:center;">Interactive 3D viewer unavailable. <a href="https://www.rcsb.org/structure/3LXK" target="_blank" rel="noopener">View PDB: 3LXK</a></div>';
    }
  } else if (viewerEl) {
    viewerEl.innerHTML = '<div style="padding:24px;color:#6B7280;font-size:0.9rem;text-align:center;">Interactive 3D viewer loads when online. <a href="https://www.rcsb.org/structure/3LXK" target="_blank" rel="noopener">View PDB: 3LXK</a></div>';
  }
})();
