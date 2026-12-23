"use strict";

const isEnglish = document.documentElement.lang === "en";

const texts = isEnglish ? {
  email: "Check the address: it should look like name@example.com",
  phoneEmpty: "Enter your phone number",
  phone: "Check the number: it should have 10 to 15 digits",
  consent: "Please tick the consent box",
  sent: "Sent. This is a demo form, your data has not gone anywhere",
  map: "Map: 21A, 6th Microdistrict St., Nizhny Novgorod",
} : {
  email: "Проверьте адрес: нужен вид name@example.ru",
  phoneEmpty: "Укажите телефон",
  phone: "Проверьте номер: нужно от 10 до 15 цифр",
  consent: "Отметьте согласие на обработку данных",
  sent: "Отправлено. Это учебная форма, данные никуда не ушли",
  map: "Карта: ул. 6-ой Микрорайон, д.21А, Нижний Новгород",
};

// Меню
const burger = document.querySelector(".burger");

if (burger) {
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };

  burger.addEventListener("click", () => {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });
  document.querySelector(".overlay").addEventListener("click", () => setMenu(false));
  document.querySelectorAll(".menu a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      burger.focus();
    }
  });
}

// Учебная форма: проверяет поля, но ничего не отправляет и не хранит
const form = document.querySelector(".form");

if (form) {
  const rules = {
    email: (field) => !field.value.trim() || field.validity.valid
      ? "" : texts.email,
    phone: (field) => {
      const digits = field.value.replace(/\D/g, "").length;
      if (!field.value.trim()) return texts.phoneEmpty;
      return /^[\d\s()+-]+$/.test(field.value) && digits >= 10 && digits <= 15
        ? "" : texts.phone;
    },
    consent: (field) => field.checked ? "" : texts.consent,
  };

  const check = (name) => {
    const field = form.elements[name];
    const message = rules[name](field);
    document.getElementById(`${name}-error`).textContent = message;
    field.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
  };

  // После первой ошибки поле перепроверяется при каждом изменении
  form.addEventListener("input", ({ target }) => {
    if (target.getAttribute("aria-invalid") === "true") check(target.name);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const wrong = Object.keys(rules).filter((name) => !check(name));
    const done = form.querySelector(".form__done");
    done.textContent = "";
    done.hidden = true;

    if (wrong.length) {
      form.elements[wrong[0]].focus();
      return;
    }
    form.reset();
    done.hidden = false;
    done.textContent = texts.sent;
  });
}

// Карта: до нажатия к серверам Яндекса нет ни одного запроса
const mapButton = document.querySelector(".map__button");

if (mapButton) {
  mapButton.hidden = false;
  mapButton.addEventListener("click", () => {
    const place = "43.8694765,56.2253669"; // долгота, широта
    const query = new URLSearchParams({ ll: place, z: "14", pt: `${place},pm2rdm` });
    const frame = document.createElement("iframe");
    frame.className = "map__frame";
    frame.title = texts.map;
    frame.src = `https://yandex.${isEnglish ? "com" : "ru"}/map-widget/v1/?${query}`;
    frame.allowFullscreen = true;
    mapButton.parentElement.append(frame);
    mapButton.hidden = true;
    frame.focus();
  });
}

// Плавное появление блоков на широких экранах
if (matchMedia("(min-width: 961px) and (prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add("is-visible");
      observer.unobserve(target);
    });
  }, { rootMargin: "0px 0px -100px" });

  document.querySelectorAll("[data-reveal]").forEach((block) => {
    if (block.getBoundingClientRect().top < innerHeight) return;
    block.classList.add("reveal");
    observer.observe(block);
  });
}
