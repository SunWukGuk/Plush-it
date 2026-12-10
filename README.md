Plush IT — Інтернет-магазин плюшевих іграшок

[![React](https://img.shields.io/badge/React-18%2F19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Ready-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![GitHub Pages](https://img.shields.io/badge/Hosted_with-GitHub_Pages-222222?logo=github)](https://sunwukguk.github.io/Plush-it/)

Підсумкова індивідуальна робота з навчальної дисципліни **«Веб-технології та веб-дизайн»**.  
Застосунок розроблено на основі компонентного підходу бібліотеки **React**, зібрано інструментом **Vite** та автоматично розгорнуто через **GitHub Actions**.

Опублікований сайт
Переглянути працюючий проєкт наживо в інтернеті:  
[https://sunwukguk.github.io/Plush-it/](https://sunwukguk.github.io/Plush-it/)**

Основний функціонал
* **Компонентна декомпозиція:** чіткий поділ інтерфейсу на модульні компоненти (`Header`, `Hero`, `Catalog`, `Card`, `Footer`).
* **Кероване поле пошуку (Controlled Component):** реактивна фільтрація іграшок за назвою без урахування регістру з підрахунком знайдених результатів.
* **Спільний стан (Lifting State Up):** підняття стану лічильника кошика до найближчого спільного предка (`App`) та оновлення індикатора в шапці сайту через колбеки подій у картках.
* **Кастомізований темний дизайн:** адаптивна 12-колонкова сітка Bootstrap 5, доповнена власною палітрою CSS-змінних фірмової теми магазину.
* **SEO-оптимізація:** налаштовані метадані `title`, `description`, розмітка Open Graph, фавікон, карти індексації `sitemap.xml`, `robots.txt` та інтеграція з Google Search Console.

Стек технологій
* **Фронтенд:** React, JSX, JavaScript (ES6+)
* **Стилізація:** Bootstrap 5 (CDN), CSS3 (Custom Variables, Flexbox, Grid)
* **Збірка проєкту:** Vite
* **Контроль версій та CI/CD:** Git, GitHub, GitHub Actions, GitHub Pages

Структура репозиторію
```text
Plush-it/
├── .github/workflows/
│   └── deploy.yml          # Сценарій CI/CD для автодеплою на GitHub Pages
├── public/
│   ├── images/             # Зображення товарів та логотипи
│   ├── favicon.ico         # Піктограма сайту для вкладки браузера
│   ├── robots.txt          # Інструкції для пошукових роботів
│   └── sitemap.xml         # Карта сайту для індексації Google
├── src/
│   ├── components/         # Компоненти інтерфейсу
│   │   ├── Card.jsx        # Картка товару (Props, обробка onClick)
│   │   ├── Catalog.jsx     # Каталог, пошук та генерація списку карток (.map)
│   │   ├── Header.jsx      # Шапка з реактивним лічильником замовлень
│   │   ├── Hero.jsx        # Промо-банер сайту
│   │   └── Footer.jsx      # Підвал сайту з контактами
│   ├── data/
│   │   └── products.js     # База даних товарів (масив об'єктів)
│   ├── App.jsx             # Кореневий компонент (спільний стан кошика)
│   ├── main.jsx            # Точка монтування React-застосунку в DOM
│   └── style.css           # Таблиця стилів темної теми Plush IT
├── index.html              # HTML-каркас з метатегами та шрифтами
├── vite.config.js          # Конфігурація базового шляху Vite для GitHub Pages
└── package.json            # Перелік залежностей та скриптів збірки