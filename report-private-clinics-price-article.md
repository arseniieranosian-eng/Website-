# Отчёт: статья «Kolik stojí SEO pro soukromou kliniku» (ТЗ 01.01.2027)

URL: `/blog/kolik-stoji-seo-pro-soukromou-kliniku/` (только cs, без hreflang), ключ роута `blogPrivateClinicsPrice`.
`npm run build` — EXIT 0. Новый `check-post-private-clinics-price-cs.mjs` (добавлен в цепочку сборки) проходит с одним WARNING: нет даты публикации (см. ниже). **Ничего не закоммичено и не запушено** (по ТЗ).

## Что создано и изменено
| Файл | Что |
|---|---|
| `src/data/post-private-clinics-price-cs.ts` (новый) | все тексты дословно по ТЗ, флаги и константы автора |
| `src/views/PostPrivateClinicsPriceCsPage.astro` (новый) | страница по образцу статьи про стоматологию |
| `src/components/ClinicScopeCalc.astro` (новый) | калькулятор объёма работ |
| `src/lib/schema-post-private-clinics-price.ts` (новый) | WebPage + BlogPosting + FAQPage (5 вопросов = видимому тексту); BreadcrumbList, Person, WebSite добавляет layout |
| `scripts/check-post-private-clinics-price-cs.mjs` (новый), `package.json` | проверка |
| `src/i18n/routes.ts`, `src/i18n/meta.ts` | роут (ONLY_LANGS `['cs']`, родитель `blog`), Title 46 / Description 118 / H1 62 знака по ТЗ |
| `src/pages/[...slug].astro`, `src/lib/page-art.ts`, `src/data/toc-ids.ts` | подключение, иллюстрация-статья, 8 id: cena, slozeni, formaty, start-full, nezahrnuje, kalkulacka, faq, dalsi-clanky |
| `src/data/blog-posts.ts` | карточка статьи (пустая дата, `draft: true`), ключ добавлен в группу блога «Soukromé kliniky» |
| `src/styles/global.css` | стили калькулятора (в конец файла) |
Пути в ТЗ (`src/data/meta.ts`, `src/data/page-art.ts`) в репозитории другие: `src/i18n/meta.ts`, `src/lib/page-art.ts`. Правил там.

## Замеры
Ответы H2: 55, 46, 45, 45, 44, 41 слов; FAQ: 41, 47, 44, 42, 41 — совпадают с цифрами ТЗ, все в диапазоне 40–60. Цены 3 000 / 5 000 / 50 000 / 30 000 Kč берутся из общих констант (30 000 = `CLINICS_FULL_SEO_FROM` со страницы клиник). Запрещённые слова не найдены. Одна кнопка (CTA «Chci bezplatný audit» → `/audit-zdarma/`), одна цитата, ссылки на статьи в тексте только через карточки.

## Калькулятор
Радио 1–6+ (ничего не выбрано), чекбокс карт, кнопка «Resetovat» сбрасывает всё и прячет результат. Показывает: страницы услуг (отделения × 3), профили врачей (× 2), карты ано/не, текст объёма («Rozsah odpovídá Full SEO od 30 000 Kč měsíčně. Přesnou cenu stanovím po auditu.»; при 1 отделении добавлено про формат Start). Для «6+» выводится «alespoň 18» и «alespoň 12». Цены как таковой калькулятор не считает. Сверху результата дисклеймер, vanilla JS, без сети, хранилища и аналитики, результат пишется через `textContent`. Проверено в браузере: логика (1 → 3/2, 3 → 9/6, 6+ → ≥18/≥12), сброс, noscript («Pro zobrazení kalkulačky je potřeba zapnout JavaScript.»), 320 px без горизонтальной прокрутки. **Множители N=3, M=2** — константы `SCOPE_PAGES_PER_DEPT` и `SCOPE_DOCTORS_PER_DEPT` в data-файле статьи [?5].

## Что осталось автору
1. **Дата публикации** [?1]: `POST_PRIVATE_CLINICS_PRICE_PUBLISHED = ''` в `src/data/post-private-clinics-price-cs.ts` (формат `2027-01-01`). Пока пусто, даты нет ни в тексте, ни в разметке. В строке источника стоит «leden 2027» из ТЗ (константа `PRICE_SOURCE_DATE`), можно изменить.
2. **Публикация:** `POST_PRIVATE_CLINICS_PRICE_DRAFT = true` прячет карточку в блоге; после проверки поставить `false`. Сама страница собирается уже сейчас (есть в `sitemap.xml`).
3. **Цитата** [?2] — по умолчанию текст из ТЗ.
4. **Фото** [?3]: обложки нет, в статье нет картинки над H1, OG стандартный. Пришлите фото или укажите существующее.
5. **Третья карточка** [?4]: в «Další články» пока две (исследование и «Jak získat pacienty…»); добавлю по вашему выбору.

## Отклонения и замечания
- Вступление (лид) в ТЗ не дано дословно, написал по образцу стоматологической статьи: про цену работы, не про медицину, без обещаний.
- Строка источника под H2-1 («Ceny vycházejí ze stránek Konzultace, SEO Start, Full SEO a Lokální SEO a mapy na tomto webu.») моя: в ТЗ нужны ссылки на все пять страниц, включая `/lokalni-seo-mapy/`.
- CTA из ТЗ разбит на заголовок («Chcete vědět…?») и текст («Pošlu vám…»), как у стоматологической статьи. K5 стоит над CTA, K7 под ним.
- Общий дисклеймер «Uvedené ceny jsou orientační…» из стоматологической статьи не добавлял: его заменяет K5 из ТЗ.
- Время чтения считается автоматически (6 мин).
