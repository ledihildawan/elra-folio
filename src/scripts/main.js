import { Call02Icon, Mail01Icon } from '@hugeicons/core-free-icons'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/700.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import '@fontsource/montserrat/800.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/playfair-display/800.css'
import '@fontsource/playfair-display/700-italic.css'
import '@fontsource/playfair-display/800-italic.css'
import '@fontsource/yellowtail/400.css'
import '@fontsource/lobster/400.css'
    (() => {
      "use strict";

      /* Single Source of Truth for Design Tokens & Content Data */
      const PORTFOLIO_DATA = Object.freeze({
        colorTokens: [
          { name: "--color-crimson-900", hex: "#700607" },
          { name: "--color-crimson-800", hex: "#7A0000" },
          { name: "--color-crimson-500", hex: "#BE5552" },
          { name: "--color-crimson-muted", hex: "#866669" },
          { name: "--color-cream-100", hex: "#FFFDE8" },
          { name: "--color-cream-200", hex: "#F8F8DF" },
          { name: "--color-cream-300", hex: "#FFF3DC" },
          { name: "--color-cream-400", hex: "#F4E7D1" },
          { name: "--color-neutral-0", hex: "#FEFEFE" },
          { name: "--color-neutral-200", hex: "#CABCBE" }
        ],
        fontTokens: [
          { name: "--font-script", value: '"Yellowtail", cursive' },
          { name: "--font-display", value: '"Playfair Display", Georgia, serif' },
          { name: "--font-label", value: '"Montserrat", sans-serif' },
          { name: "--font-body", value: '"DM Sans", system-ui, sans-serif' }
        ],
        typeReadouts: [
          { label: "--text-hero-script", selector: ".hero__script" },
          { label: "--text-hero-sub", selector: ".hero__sub" },
          { label: "--text-display-xl", selector: "#about .section__title" },
          { label: "--text-display-sub", selector: ".portfolio__subtitle" },
          { label: "--text-platform-label", selector: ".social__label" },
          { label: "--text-heading-sm", selector: ".skills__label" },
          { label: "--text-body", selector: ".about__text" },
          { label: "--text-meta", selector: ".section__header" }
        ],
        spaceTokens: [
          { name: "--space-2", px: 8 },
          { name: "--space-3", px: 12 },
          { name: "--space-4", px: 16 },
          { name: "--space-6", px: 24 },
          { name: "--space-8", px: 32 },
          { name: "--space-12", px: 48 },
          { name: "--space-16", px: 64 }
        ],
        brandItems: [
          { title: "Outdoor Knit", tag: "Fashion", bg: "linear-gradient(155deg,#5f8f53 0%,#1f3e2c 100%)", desc: "Outdoor lookbook pairing natural garden greens with warm orange accents." },
          { title: "Coastal Blue", tag: "Apparel", bg: "linear-gradient(155deg,#4f8cc9 0%,#263829 100%)", desc: "Casual catalog shoot set in bright daylight against open grass." },
          { title: "Maroon Set", tag: "Streetwear", bg: "linear-gradient(155deg,#8d5e58 0%,#522026 100%)", desc: "Two-frame split composition highlighting maroon coordinated tailoring." },
          { title: "Playful Collage", tag: "Campaign", bg: "linear-gradient(155deg,#99c4e0 0%,#556c85 100%)", desc: "Retro desktop-inspired digital collage crafted for a youth launch." },
          { title: "Eyewear Duo", tag: "Accessories", bg: "linear-gradient(155deg,#786a62 0%,#262120 100%)", desc: "Close-up vertical split framing two sunglasses silhouettes." },
          { title: "Tumbler Day", tag: "Lifestyle", bg: "linear-gradient(155deg,#6f92c2 0%,#3a314e 100%)", desc: "Natural-light product photography featuring outdoor lifestyle hydration." },
          { title: "Flannel Tote", tag: "Bags", bg: "linear-gradient(155deg,#a98f79 0%,#4b3e33 100%)", desc: "Everyday urban cafe portrait spotlighting a textured shoulder bag." },
          { title: "Book & Pack", tag: "Editorial", bg: "linear-gradient(155deg,#63788f 0%,#323942 100%)", desc: "Playful editorial pairing between backpacks and reading culture." },
          {
            title: "Garden Tote",
            tag: "Fashion",
            img: "/images/portfolio-1.jpg",
            bg: "linear-gradient(155deg,#6e674d 0%,#2f3a29 100%)",
            desc: "Beige overshirt, dark trousers, and crimson tote styled in the garden."
          },
                    { title: "Skincare Split", tag: "Beauty", bg: "linear-gradient(155deg,#b5a99c 0%,#47403a 100%)", desc: "Stacked dual-frame layout for clean daily skincare reviews." },
          { title: "Denim Layer", tag: "Fashion", bg: "linear-gradient(155deg,#5a7496 0%,#263242 100%)", desc: "Casual denim layering shot for seasonal lookbook." },
          { title: "Lip Tint Glow", tag: "Beauty", bg: "linear-gradient(155deg,#c96f7b 0%,#52232a 100%)", desc: "Close-up beauty campaign highlighting glossy lip tint." },
          { title: "Canvas Mini", tag: "Bags", bg: "linear-gradient(155deg,#a39382 0%,#3e362e 100%)", desc: "Minimalist daily carry styled with neutral tones." },
          { title: "Sunlit Knit", tag: "Apparel", bg: "linear-gradient(155deg,#d4a373 0%,#5c4228 100%)", desc: "Warm afternoon knitwear editorial outdoors." },
          { title: "Matcha Break", tag: "Lifestyle", bg: "linear-gradient(155deg,#6b8f71 0%,#27382a 100%)", desc: "Cafe lifestyle reel frame with soft natural light." }
        ],
        socialGroups: [
          {
            label: "content on IG",
            cards: [{
              title: "Instagram Feed",
              meta: "3x3 Editorial Grid · Light Surface",
              variant: "pf-card--social-light",
              platform: "IG",
              bg: "linear-gradient(135deg, #f7e4d4 0%, #e7d1d6 100%)",
              desc: "Curated Instagram feed balancing warm outdoor outfits with clean editorial framing.",
              tiles: ["#d6a29a", "#6c8f73", "#d9c0a3", "#a3b5c4", "#7a0000", "#c4a89d", "#4f6b54", "#e0c8a8", "#7c5b61"],
              metrics: ["Feed", "Reels", "9 Posts"]
            }]
          },
          {
            label: "content on Tiktok",
            cards: [{
              title: "TikTok Profile",
              meta: "Vertical Video Showcase",
              variant: "pf-card--social-light",
              platform: "TikTok",
              bg: "linear-gradient(135deg, #d7e3dc 0%, #b8c9d4 100%)",
              desc: "Short-form video collection covering book reviews, daily styling, and editing tips.",
              tiles: ["#4b5563", "#8a5a44", "#5c7a67", "#a67c52", "#700607", "#607d8b"],
              metrics: ["Video", "3:4", "6 Clips"]
            }]
          },
          {
            label: "content on x",
            className: "social-group--x",
            isXGrid: true,
            cards: [
              {
                title: "X Thread — Space",
                meta: "Dark Post Card · 2-Photo Split",
                variant: "pf-card--social-dark",
                platform: "X",
                bg: "linear-gradient(135deg, #1b2430 0%, #46586b 100%)",
                desc: "Recommended quiet reading corners presented in a clean side-by-side layout.",
                text: "Cozy corners for reading and afternoon content editing.",
                media: ["linear-gradient(160deg,#7c98ad,#3b4c5c)", "linear-gradient(160deg,#a6a095,#544e46)"],
                metrics: ["♡ 412", "↻ 58"]
              },
              {
                title: "X Thread — Palette",
                meta: "Dark Post Card · Color Match",
                variant: "pf-card--social-dark",
                platform: "X",
                bg: "linear-gradient(135deg, #4b2354 0%, #8ea83e 100%)",
                desc: "Deep plum and olive outfit color pairing for weekend fashion inspiration.",
                text: "Deep plum + olive tones for an effortless weekend look.",
                media: ["linear-gradient(160deg,#8ea83e,#4a2c5a)", "linear-gradient(160deg,#b7c95d,#6d7d33)"],
                metrics: ["♡ 1.4K", "↻ 190"]
              },
              {
                title: "X Thread — Lifestyle",
                meta: "Dark Post Card · Story Frame",
                variant: "pf-card--social-dark",
                platform: "X",
                bg: "linear-gradient(135deg, #2d2624 0%, #706259 100%)",
                desc: "Everyday editorial moments framed as crisp two-column visual stories.",
                text: "Quick visual notes from last week’s book bouquet shoot.",
                media: ["linear-gradient(160deg,#d8cec4,#8c8177)", "linear-gradient(160deg,#b5c2c9,#6d7a82)"],
                metrics: ["♡ 2.6K", "↻ 320"]
              }
            ]
          }
        ],
        talentItems: [
          { title: "Poolside Promo", tag: "Commercial", bg: "linear-gradient(160deg,#399fd1 0%,#d9a938 100%)", desc: "Bright summer outdoor talent shoot for a beverage brand campaign." },
          { title: "Back to Campus", tag: "Lookbook Duo", bg: "linear-gradient(160deg,#7c6458 0%,#2d343d 100%)", desc: "Duo catalog session showcasing backpacks against warm wood tones." },
          { title: "Travel Poster", tag: "Campaign", bg: "linear-gradient(160deg,#8c6d46 0%,#3a3026 100%)", desc: "Editorial travel poster concept pairing bold display type with candid motion." },
          {
            title: "Urban Walk",
            tag: "Lifestyle",
            img: "/images/portfolio-2.jpg",
            bg: "linear-gradient(160deg,#6e8a62 0%,#354233 100%)",
            desc: "Golden-hour candid portrait shot for clean modern lifestyle branding."
          }
        ]
      });

      /* Service: Toast Notifications */
      const Toast = (() => {
        const el = document.getElementById("toast");
        let timerId = null;
        return {
          show(message) {
            el.textContent = message;
            el.classList.add("is-visible");
            clearTimeout(timerId);
            timerId = setTimeout(() => el.classList.remove("is-visible"), 1800);
          }
        };
      })();

      /* Service: Clipboard with graceful fallback */
      const Clipboard = {
        copy(value, label = value) {
          const fallback = () => {
            const area = document.createElement("textarea");
            area.value = value;
            area.style.cssText = "position:fixed;opacity:0";
            document.body.appendChild(area);
            area.select();
            try {
              document.execCommand("copy");
              Toast.show(`Disalin: ${label}`);
            } catch {
              Toast.show("Gagal menyalin");
            } finally {
              area.remove();
            }
          };
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(value).then(() => Toast.show(`Disalin: ${label}`), fallback);
          } else {
            fallback();
          }
        }
      };

      /* Helper: Safe DOM Element Factory */
      const createEl = (tag, className, attrs = {}) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        for (const [key, val] of Object.entries(attrs)) {
          node.setAttribute(key, val);
        }
        return node;
      };

      /* Renderer: Portfolio Grids */
      const PortfolioRenderer = {
        createMediaCard(item, metaPrefix, tall = false) {
          const btn = createEl("button", `card${tall ? " pf-card--tall" : ""}`, {
            type: "button",
            "data-title": item.title,
            "data-meta": `${metaPrefix} · ${item.tag}`,
            "data-bg": item.bg,
            "data-desc": item.desc
          });
          btn.style.background = item.bg;

          if (item.img) {
            btn.appendChild(createEl("img", "pf-card-photo", { src: item.img, alt: item.title }));
          }
          const cap = createEl("span", "pf-card-caption");
          cap.textContent = item.title;
          const sub = createEl("span", "pf-card-sub");
          sub.textContent = item.tag;
          btn.append(cap, sub);
          return btn;
        },

        createSocialCard(card) {
          const btn = createEl("button", `card ${card.variant}`, {
            type: "button",
            "data-title": card.title,
            "data-meta": card.meta,
            "data-bg": card.bg,
            "data-desc": card.desc
          });

          const bar = createEl("span", "mock-bar");
          bar.innerHTML = `<span>@ElraFolio</span><span>${card.platform}</span>`;
          btn.appendChild(bar);

          if (card.text) {
            const textEl = createEl("span", "mock-post-text");
            textEl.textContent = card.text;
            btn.appendChild(textEl);
          }
          if (card.tiles) {
            const grid = createEl("span", "mock-grid-3x3", { "aria-hidden": "true" });
            card.tiles.forEach((hex) => {
              const cell = createEl("span");
              cell.style.background = hex;
              grid.appendChild(cell);
            });
            btn.appendChild(grid);
          }
          if (card.media) {
            const media = createEl("span", "mock-post-media", { "aria-hidden": "true" });
            card.media.forEach((grad) => {
              const cell = createEl("span");
              cell.style.background = grad;
              media.appendChild(cell);
            });
            btn.appendChild(media);
          }

          const metrics = createEl("span", "mock-metrics");
          card.metrics.forEach((m) => {
            const item = createEl("span");
            item.textContent = m;
            metrics.appendChild(item);
          });
          btn.appendChild(metrics);
          return btn;
        },

        mountAll() {
          const brandFrag = document.createDocumentFragment();
          PORTFOLIO_DATA.brandItems.forEach((item) => {
            brandFrag.appendChild(this.createMediaCard(item, "with brands"));
          });
          document.getElementById("portfolio__grid").appendChild(brandFrag);

          const socialFrag = document.createDocumentFragment();
          PORTFOLIO_DATA.socialGroups.forEach((group) => {
            const wrap = createEl("div", `social__group${group.className ? " " + group.className : ""}`);
            const label = createEl("h3", "section__title--serif social__label");
            label.textContent = group.label;
            wrap.appendChild(label);

            if (group.isXGrid) {
              const grid = createEl("div", "social__x-grid");
              group.cards.forEach((c) => grid.appendChild(this.createSocialCard(c)));
              wrap.appendChild(grid);
            } else {
              group.cards.forEach((c) => wrap.appendChild(this.createSocialCard(c)));
            }
            socialFrag.appendChild(wrap);
          });
          const socialMount = document.getElementById("social__groups");
          if (socialMount) socialMount.appendChild(socialFrag);

          const talentFrag = document.createDocumentFragment();
          PORTFOLIO_DATA.talentItems.forEach((item) => {
            talentFrag.appendChild(this.createMediaCard(item, "as a talent", true));
          });
          document.getElementById("talent-grid").appendChild(talentFrag);
        }
      };

      /* Controller: Lightbox Modal */
      const Lightbox = (() => {
        const root = document.getElementById("lightbox");
        const titleEl = document.getElementById("lightbox-title");
        const previewEl = document.getElementById("lightbox-preview");
        const descEl = document.getElementById("lightbox-desc");

        return {
          open(card) {
            titleEl.textContent = card.dataset.title || "Preview";
            previewEl.style.background = card.dataset.bg || "#700607";
            previewEl.textContent = card.dataset.meta || "";
            descEl.textContent = card.dataset.desc || "";
            root.classList.add("is-open");
            root.setAttribute("aria-hidden", "false");
          },
          close() {
            root.classList.remove("is-open");
            root.setAttribute("aria-hidden", "true");
          },
          isOpen: () => root.classList.contains("is-open"),
          element: root
        };
      })();

      /* Controller: Design System Token Inspector */
      const Inspector = (() => {
        const drawer = document.getElementById("token-drawer");
        const guideBtn = document.getElementById("toggle-guides");
        const drawerBtn = document.getElementById("toggle-drawer");
        const typeList = document.getElementById("type-list");

        const renderSwatches = () => {
          const frag = document.createDocumentFragment();
          PORTFOLIO_DATA.colorTokens.forEach(({ name, hex }) => {
            const btn = createEl("button", "swatch-btn", {
              type: "button",
              "data-copy": `var(${name}) /* ${hex} */`,
              "data-copy-label": hex
            });
            btn.innerHTML =
              `<span class="swatch-chip" style="background:${hex}"></span>` +
              `<span class="swatch-meta">` +
              `<span class="swatch-name">${name.replace("--color-", "")}</span>` +
              `<span class="swatch-hex">${hex}</span></span>`;
            frag.appendChild(btn);
          });
          document.getElementById("swatch-grid").appendChild(frag);
        };

        const renderSpaceBars = () => {
          const frag = document.createDocumentFragment();
          PORTFOLIO_DATA.spaceTokens.forEach(({ name, px }) => {
            const row = createEl("div", "space-row");
            row.innerHTML =
              `<span>${name}</span>` +
              `<span class="space-bar-track"><span class="space-bar-fill" style="width:${(px / 64) * 100}%"></span></span>` +
              `<span style="text-align:right;color:rgba(255,243,220,.7)">${px}px</span>`;
            frag.appendChild(row);
          });
          document.getElementById("space-list").appendChild(frag);
        };

        const updateTypeReadouts = () => {
          const frag = document.createDocumentFragment();
          PORTFOLIO_DATA.typeReadouts.forEach(({ label, selector }) => {
            const target = document.querySelector(selector);
            const size = target ? `${parseFloat(getComputedStyle(target).fontSize).toFixed(1)}px` : "—";
            const row = createEl("div", "type-row");
            row.innerHTML =
              `<span class="type-token">${label}</span>` +
              `<span class="type-computed">${size}</span>`;
            frag.appendChild(row);
          });
          typeList.replaceChildren(frag);
        };

        const buildRootCssSnippet = () => {
          const lines = [":root {"];
          PORTFOLIO_DATA.colorTokens.forEach((t) => lines.push(`  ${t.name}: ${t.hex};`));
          PORTFOLIO_DATA.fontTokens.forEach((t) => lines.push(`  ${t.name}: ${t.value};`));
          lines.push("  --deck-max-width: 90rem; /* 1440px */");
          lines.push("  --container-max: 75rem; /* 1200px */");
          lines.push("  --gap-grid: clamp(1.75rem, 4.5vw, 4rem);");
          lines.push("  --frame-inset: clamp(0.75rem, 2.2vw, 1.5rem);");
          lines.push("}");
          return lines.join("\n");
        };

        const setDrawerOpen = (open) => {
          drawer.classList.toggle("is-open", open);
          drawer.setAttribute("aria-hidden", String(!open));
          drawerBtn.setAttribute("aria-pressed", String(open));
          if (open) updateTypeReadouts();
        };

        return {
          init() {
            renderSwatches();
            renderSpaceBars();
            updateTypeReadouts();
            window.addEventListener("resize", updateTypeReadouts, { passive: true });
            guideBtn.addEventListener("click", () => {
              const active = document.body.classList.toggle("show-guides");
              guideBtn.setAttribute("aria-pressed", String(active));
            });
            drawerBtn.addEventListener("click", () => setDrawerOpen(!drawer.classList.contains("is-open")));
            document.getElementById("close-drawer").addEventListener("click", () => setDrawerOpen(false));
            document.getElementById("copy-all-css").addEventListener("click", () => {
              Clipboard.copy(buildRootCssSnippet(), ":root CSS tokens");
            });
          },
          isOpen: () => drawer.classList.contains("is-open"),
          close: () => setDrawerOpen(false)
        };
      })();

      /* Bootstrap & Single Delegated Event Listener */
      PortfolioRenderer.mountAll();
      Inspector.init();

      document.addEventListener("click", (event) => {
        const card = event.target.closest(".card");
        if (card) {
          Lightbox.open(card);
          return;
        }
        const copyTrigger = event.target.closest("[data-copy]");
        if (copyTrigger) {
          Clipboard.copy(copyTrigger.dataset.copy, copyTrigger.dataset.copyLabel || copyTrigger.dataset.copy);
          return;
        }
        if (event.target === Lightbox.element || event.target.closest("#lightbox-close")) {
          Lightbox.close();
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        if (Lightbox.isOpen()) Lightbox.close();
        else if (Inspector.isOpen()) Inspector.close();
      });
    })();

const renderHugeIcon = (iconData, size = 18) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', String(size))
  svg.setAttribute('height', String(size))
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '1.8')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  svg.setAttribute('aria-hidden', 'true')
  iconData.forEach(([tag, attrs]) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag)
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)))
    svg.appendChild(el)
  })
  return svg
}

document.querySelectorAll('.contact__icon').forEach((el, i) => {
  el.replaceChildren(renderHugeIcon(i === 0 ? Call02Icon : Mail01Icon, 18))
})