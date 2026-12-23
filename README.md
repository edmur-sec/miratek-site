# MIRATEK, learning project

A freight company website in plain HTML, CSS and JavaScript, with no frameworks and no build step.
This is a personal learning project, not the official company website.

**Open the site:** https://edmur-sec.github.io/miratek-site/en/

- Russian and English versions
- Light and dark themes: follows the system first, then the visitor's choice
- Responsive layout from 320 px
- Strict Content Security Policy, no cookies or visit counters
- Yandex map loads only on request
- Demo form: the data is not sent anywhere
- Custom 404 page

To run it locally, clone the repository into a folder named `miratek-site` and run this from its parent folder:

```
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000/miratek-site/.

Names, logos and photos belong to their respective owners. The Inter font is licensed under the SIL OFL 1.1: `fonts/Inter-LICENSE.txt`.

---

# МИРАТЭК, учебный проект

Сайт грузоперевозок на чистом HTML, CSS и JavaScript, без фреймворков и сборки.
Это личный учебный проект, не официальный сайт компании.

**Открыть сайт:** https://edmur-sec.github.io/miratek-site/

- Русская и английская версии
- Светлая и тёмная темы: сначала как в системе, потом по выбору посетителя
- Адаптивная вёрстка от 320 px
- Строгая Content Security Policy, без cookie и счётчиков
- Карта Яндекса загружается только по нажатию
- Форма демонстрационная: данные никуда не отправляются
- Своя страница 404

Чтобы запустить у себя, склонируй репозиторий в папку `miratek-site` и выполни из папки уровнем выше:

```
python3 -m http.server 8000 --bind 127.0.0.1
```

Затем открой http://localhost:8000/miratek-site/.

Названия, логотипы и фотографии принадлежат их владельцам. Шрифт Inter распространяется по лицензии SIL OFL 1.1: `fonts/Inter-LICENSE.txt`.
