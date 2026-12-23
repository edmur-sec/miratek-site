"use strict";

// Подключён в <head> без defer: тема должна встать до первой отрисовки, иначе страница мигнёт
{
  const KEY = "miratek-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");

  // В некоторых режимах браузера обращение к localStorage вызывает ошибку
  const saved = () => {
    try { return localStorage.getItem(KEY); } catch { return null; }
  };

  const isDark = () => document.documentElement.dataset.theme === "dark";

  const apply = (dark) => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelector(".theme-toggle")?.setAttribute("aria-pressed", String(dark));
  };

  // Выбор посетителя важнее настройки системы
  const current = () => {
    const choice = saved();
    return choice === "dark" || (choice !== "light" && system.matches);
  };

  apply(current());
  system.addEventListener("change", () => apply(current()));
  addEventListener("storage", (event) => { if (event.key === KEY) apply(current()); });
  // Возврат кнопкой «Назад» достаёт страницу из памяти со старой темой
  addEventListener("pageshow", (event) => { if (event.persisted) apply(current()); });

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    button.hidden = false;
    button.setAttribute("aria-pressed", String(isDark()));
    button.addEventListener("click", () => {
      const dark = !isDark();
      try { localStorage.setItem(KEY, dark ? "dark" : "light"); } catch { /* выбор проживёт до перезагрузки */ }
      apply(dark);
    });
  });
}
