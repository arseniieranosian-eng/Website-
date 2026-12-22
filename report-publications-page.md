# Отчёт: страница «Odborné publikace» (ТЗ 22.12.2026)

URL: `/odborne-publikace/` (только cs, без hreflang). `npm run build` — EXIT 0, новый `check-page-publications-cs.mjs` в цепочке сборки проходит.

## Файлы
| Файл | Что |
|---|---|
| `src/data/page-publications-cs.ts` (новый) | данные 3 карточек, вводный абзац, даты-значения [?1] |
| `src/views/PagePublicationsCsPage.astro` (новый) | страница (PageHero + сетка карточек) |
| `src/lib/schema-page-publications.ts` (новый) | WebPage+CollectionPage и ItemList из 3 элементов |
| `scripts/check-page-publications-cs.mjs` (новый), `package.json` | проверка в цепочке |
| `public/images/pub-media24.webp`, `pub-freshmedia.webp`, `pub-kbpreklady.webp` | изображения 960×540 (16:9) из файлов автора |
| `src/i18n/routes.ts`, `src/i18n/meta.ts` | ключ `publications`, `/odborne-publikace/`, `ONLY_LANGS: ['cs']`, Title/Description/H1 по ТЗ |
| `src/pages/[...slug].astro` | подключение страницы |
| `src/components/Header.astro` | меню «Kdo jsem»: O mně · Recenze · Časté dotazy · **Odborné publikace** (пункт только в cs) |
| `src/components/Footer.astro` | ссылка «Odborné publikace» в столбце «Stránky» (только cs) |
| `src/styles/global.css` | `.publications-grid`, `.publication-card*` (в конец файла) |

## Соответствие чек-листу
- Title (37), Description (103), H1, canonical `https://seo-eranosian.com/odborne-publikace/`, hreflang нет — проверка скриптом.
- 3 карточки в порядке media24 → freshmedia → kbpreklady; вся карточка — ссылка `target="_blank" rel="noopener"`; на карточке freshmedia значок «v ruštině».
- Сетка: 1 колонка на телефоне (проверено на 320 px, горизонтальной прокрутки нет), 3 колонки от 900 px; hover: подъём на 4 px и тень (отключается при `prefers-reduced-motion`).
- JSON-LD: WebPage+CollectionPage, BreadcrumbList (Domů > Odborné publikace), Person, WebSite, ItemList (3 ListItem: название и URL = видимому тексту).
- Sitemap: страница в `sitemap.xml`.

## Отклонения от ТЗ
1. **Название клиента убрано из описания 3-й карточки.** Фраза «Článek pro KB PŘEKLADY.» не проходит старую проверку `check-case-cs` (анонимизация клиента кейса: имя нигде не должно встречаться). Описание теперь без этой фразы. Домен `kbpreklady.com` и ссылка оставлены как в ТЗ (проверка их пропускает). Если анонимизация больше не нужна, скажите, и я верну фразу и ослаблю проверку.
2. **Значок «🇷🇺» заменён на SVG-флаг** сайта (эмодзи-флаги не отображаются в Windows), текст «v ruštině» сохранён.
3. **`toc-ids.ts` не менялся:** он нужен только статьям блога; страница не статья, сборка без него не падает.
4. **Изображения лежат в `public/images/`** (так на остальных страницах), а не в `src/assets/publications/`. Имена по [?3]: `pub-media24.webp`, `pub-freshmedia.webp`, `pub-kbpreklady.webp`.
5. **Кадрирование:** график (1200×675) — целиком; скриншот freshmedia (портрет) — вырезан заголовок статьи без статус-бара телефона и всплывающей плашки; схема KB — на нейтральном фоне до 16:9 (иначе обрезалась бы). Схема в исходном файле обрезана снизу — так и осталось.
6. **Даты [?1]:** как в ТЗ (22. 12. 2026, 5. 12. 2026, 30. 7. 2026); для `datePublished/dateModified` страницы — 22.12.2026.
7. В описании карточки 1 стоит «8 z 46 domén»: совпадает с исследованием на сайте (8 из 46 доменов в обеих выдачах).
