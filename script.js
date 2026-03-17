/* ===============================
   Porto Bello Hotel - Editable Content
   Keep all user-facing text and links here
================================== */
const CONTENT = {
  hotelName: "Porto Bello Hotel",
  email: "hotelportobello.uz@gmail.com",
  actionLinks: {
    call: "tel:+998955011771",
    whatsapp:
      "https://api.whatsapp.com/send/?phone=998955011771&text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%0A%0A%D0%9F%D0%B8%D1%88%D1%83+%D0%B8%D0%B7+%D0%BF%D1%80%D0%B8%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D1%8F+2%D0%93%D0%98%D0%A1.%0A%0A&type=phone_number&app_absent=0",
    telegram: "https://t.me/+998955011771",
    instagram: "https://instagram.com/portobello_uz",
    website: "https://portobello.uz/",
    channel: "https://t.me/portobellohotel"
  },
  phoneNumbers: [
    { label: "+998 95 501 17 71", href: "tel:+998955011771" },
    { label: "+998 71 209 17 71", href: "tel:+998712091771" }
  ],
  i18n: {
    en: {
      heroSubtitle: "Choose a convenient way to contact us",
      heroMeta: "Fast communication for booking, questions, and assistance",
      footerThanks: "Thank you for choosing Porto Bello Hotel",
      contactsTitle: "Contact Options",
      phonesTitle: "Contact Details",
      phoneActionLabel: "Call",
      emailLabel: "Email",
      emailActionLabel: "Open",
      actions: {
        call: "Phone number (95 501 17 71)",
        whatsapp: "WhatsApp",
        telegram: "Telegram",
        instagram: "Instagram",
        website: "Website",
        channel: "Telegram Channel"
      }
    },
    ru: {
      heroSubtitle: "Выберите удобный способ связи с нами",
      heroMeta: "Быстрая связь для бронирования, вопросов и помощи",
      footerThanks: "Спасибо, что выбрали Porto Bello Hotel",
      contactsTitle: "Способы связи",
      phonesTitle: "Контактные данные",
      phoneActionLabel: "Позвонить",
      emailLabel: "Эл. почта",
      emailActionLabel: "Открыть",
      actions: {
        call: "Номер телефона (95 501 17 71)",
        whatsapp: "WhatsApp",
        telegram: "Telegram",
        instagram: "Instagram",
        website: "Сайт",
        channel: "Telegram-канал"
      }
    },
    uz: {
      heroSubtitle: "Biz bilan bog'lanishning qulay usulini tanlang",
      heroMeta: "Bron qilish, savollar va yordam uchun tezkor aloqa",
      footerThanks: "Porto Bello Hotelni tanlaganingiz uchun rahmat",
      contactsTitle: "Bog'lanish usullari",
      phonesTitle: "Aloqa ma'lumotlari",
      phoneActionLabel: "Qo'ng'iroq",
      emailLabel: "Email",
      emailActionLabel: "Ochish",
      actions: {
        call: "Telefon raqami (95 501 17 71)",
        whatsapp: "WhatsApp",
        telegram: "Telegram",
        instagram: "Instagram",
        website: "Veb-sayt",
        channel: "Telegram kanali"
      }
    }
  },
  actionOrder: ["call", "whatsapp", "telegram", "instagram", "website", "channel"]
};

/* Simple inline SVG icon set for lightweight static deployment */
const ICONS = {
  call: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l1.2 5-2.1 1.6a16 16 0 0 0 5.3 5.3L15 14l5 1.2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5A8.5 8.5 0 0 1 6.4 18.2L4 20l1.1-2.6A8.5 8.5 0 1 1 20 11.5Z"/><path d="M9.3 8.9c.3-.6.7-.6 1-.6h.3c.1 0 .3 0 .4.3l.8 1.9c.1.2 0 .3 0 .4l-.3.4c-.1.1-.2.3-.1.5.3.7 1 1.8 2.3 2.5.2.1.4.1.5 0l.4-.5c.1-.1.3-.2.5-.1l1.8.8c.1.1.2.2.2.3v.4c0 .3-.1.7-.5 1-1.1.9-2.7.7-4.8-.4-2.1-1.1-3.5-3.5-3.7-4.9-.1-.8.1-1.4.5-1.9Z"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4 3 11l5.6 2 2.1 6L14 14l4 3 3-13Z"/><path d="M8.6 13 18 6.5"/></svg>`,
  channel: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 0 1 8-8"/><path d="M4 15a12 12 0 0 1 12-12"/><path d="M4 19a16 16 0 0 1 16-16"/><circle cx="5" cy="19" r="1.7" fill="currentColor" stroke="none"/></svg>`,
  website: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.4 4 5.6 4 9s-1.5 6.6-4 9c-2.5-2.4-4-5.6-4-9s1.5-6.6 4-9Z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.2" cy="6.8" r="1"/></svg>`
};

const byId = (id) => document.getElementById(id);
let currentLang = "en";

function applyStaticText(lang) {
  const t = CONTENT.i18n[lang];
  byId("hotelName").textContent = CONTENT.hotelName;
  byId("brandFallback").textContent = CONTENT.hotelName;
  byId("heroSubtitle").textContent = t.heroSubtitle;
  byId("heroMeta").textContent = t.heroMeta;
  byId("footerHotel").textContent = CONTENT.hotelName;
  byId("footerThanks").textContent = t.footerThanks;
  byId("actionsTitle").textContent = t.contactsTitle;
  byId("numbersTitle").textContent = t.phonesTitle;
  byId("year").textContent = String(new Date().getFullYear());
}

function createActionButton(action, lang) {
  const t = CONTENT.i18n[lang];
  const label = t.actions[action.key];
  const a = document.createElement("a");
  a.className = "action-link";
  a.href = action.href;
  a.setAttribute("aria-label", `${label} - Porto Bello Hotel`);
  if (action.external) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }

  a.innerHTML = `
    <span class="icon-wrap">${ICONS[action.key] || ICONS.website}</span>
    <span class="action-label">${label}</span>
  `;
  return a;
}

function renderActions(lang) {
  const actionGrid = byId("actionGrid");
  actionGrid.innerHTML = "";
  const actions = CONTENT.actionOrder.map((key) => ({
    key,
    href: CONTENT.actionLinks[key],
    external: key !== "call"
  }));
  actions.forEach((action) => actionGrid.appendChild(createActionButton(action, lang)));
}

function renderPhones(lang) {
  const t = CONTENT.i18n[lang];
  const phoneList = byId("phoneList");
  phoneList.innerHTML = "";

  CONTENT.phoneNumbers.forEach((phone) => {
    const row = document.createElement("div");
    row.className = "phone-item";
    row.innerHTML = `
      <p class="phone-number">${phone.label}</p>
      <a class="phone-action" href="${phone.href}" aria-label="${t.phoneActionLabel} ${phone.label}">
        ${t.phoneActionLabel}
      </a>
    `;
    phoneList.appendChild(row);
  });
}

function renderEmail(lang) {
  const t = CONTENT.i18n[lang];
  const emailCard = byId("emailCard");
  emailCard.innerHTML = `
    <a class="email-link" href="mailto:${CONTENT.email}" aria-label="${t.emailLabel}: ${CONTENT.email}">
      <span>${t.emailLabel}: ${CONTENT.email}</span>
      <span>${t.emailActionLabel}</span>
    </a>
  `;
}

function setupLanguageSwitcher() {
  const buttons = document.querySelectorAll(".lang-btn");
  const updateActiveState = (lang) => {
    buttons.forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.dataset.lang;
      if (!CONTENT.i18n[lang]) return;
      currentLang = lang;
      applyStaticText(currentLang);
      renderActions(currentLang);
      renderPhones(currentLang);
      renderEmail(currentLang);
      updateActiveState(currentLang);
    });
  });
}

function setupRevealAnimation() {
  const items = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  items.forEach((item, index) => {
    window.setTimeout(() => item.classList.add("is-visible"), 90 + index * 80);
  });
}

function setupBrandFallback() {
  const brandLockup = document.querySelector(".brand-lockup");
  const brandFallback = byId("brandFallback");
  const brandImages = document.querySelectorAll("[data-brand-image]");

  if (!brandLockup || !brandFallback || brandImages.length === 0) return;

  let hasError = false;
  brandImages.forEach((img) => {
    img.addEventListener("error", () => {
      if (hasError) return;
      hasError = true;
      brandLockup.style.display = "none";
      brandFallback.hidden = false;
    });
  });
}

function setupBrandTilt() {
  const tiltItems = document.querySelectorAll("[data-tilt]");
  if (!tiltItems.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  tiltItems.forEach((item) => {
    const setTiltFromPoint = (clientX, clientY) => {
      const rect = item.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * 7;
      const rx = (0.5 - py) * 7;
      item.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      item.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    };

    item.addEventListener("pointerenter", () => {
      item.classList.add("is-tilting");
    });

    item.addEventListener("pointermove", (event) => {
      setTiltFromPoint(event.clientX, event.clientY);
    });

    item.addEventListener("pointerleave", () => {
      item.classList.remove("is-tilting");
      item.style.setProperty("--rx", "0deg");
      item.style.setProperty("--ry", "0deg");
    });

    item.addEventListener("pointerdown", (event) => {
      item.classList.add("is-tilting");
      setTiltFromPoint(event.clientX, event.clientY);
    });

    item.addEventListener("pointerup", () => {
      item.classList.remove("is-tilting");
      item.style.setProperty("--rx", "0deg");
      item.style.setProperty("--ry", "0deg");
    });
  });
}

function init() {
  applyStaticText(currentLang);
  renderActions(currentLang);
  renderPhones(currentLang);
  renderEmail(currentLang);
  setupLanguageSwitcher();
  setupBrandFallback();
  setupBrandTilt();
  setupRevealAnimation();
}

document.addEventListener("DOMContentLoaded", init);

/*
SHORT SETUP NOTE
1) Logo file:
   Logo mark file: Logo.png
   Logo name file: The name of the hotel in logo.png
   Favicon placeholder path: assets/favicon.ico

2) Colors:
   Change color variables at the top of style.css in :root
   (for example: --accent, --text, --bg).

3) Links, language text, email:
   Edit the CONTENT object in script.js (actionLinks + phoneNumbers + i18n + email).

4) GitHub Pages upload:
   Push these files to a GitHub repository root (or docs/ folder),
   then enable Settings -> Pages -> Deploy from Branch.
*/
