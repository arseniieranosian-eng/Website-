# Отчёт: английская адаптация исследования «stomatologie v Praze» + интерактив (ТЗ 21.12.2026)

Статус: сделано, `npm run build` — EXIT 0 (в цепочку добавлен новый `check-post-dental-serp-en.mjs`). **Не закоммичено, не запушено** (по ТЗ). Файл `dist.zip` приложен.

URL: `/en/blog/dental-clinics-prague-serp-audit/` (только EN, без hreflang-пары; переключатель языков — как у других EN-статей, `<link rel="alternate">` на странице нет).

## 1. Что изменено

| Файл | Что |
|---|---|
| `src/data/post-dental-serp-en.ts` (новый) | весь английский текст, данные графиков, самопроверка. `_PUBLISHED` и `_MODIFIED` = `2026-12-21` (заглушки, даты выставите вручную), `_CHECKED` = «21 December 2026» |
| `src/views/PostDentalSerpEnPage.astro` (новый) | вид статьи; данные подписей SVG («Google.cz», «Seznam.cz», «8») вынесены из вида в данные |
| `src/components/SelfCheck.astro` (новый) | интерактив «Quick self-check…», inline-скрипт, noscript |
| `src/styles/global.css` (в конец) | блок `.selfcheck*` (общие стили не менялись) |
| `src/i18n/routes.ts` | маршрут `postDentalSerpEn`, группа `'blog'`, `ONLY_LANGS: ['en']`. Резервный маршрут и `ONLY_LANGS` ключа `postWeakSeoDental` (`['cs','ru']`) не тронуты |
| `src/i18n/meta.ts` | META (только en) |
| `src/data/blog-posts.ts` | запись (lang `en`) + ключ добавлен в существующую группу `dental` → в `/en/blog/` появилась группа «Dental practices» |
| `src/pages/[...slug].astro` | импорт, строка рендера, `postDentalSerpEn: null` в `VIEWS` |
| `src/data/toc-ids.ts` | `TOC_IDS_RU_ONLY.postDentalSerpEn` — 11 id |
| `src/lib/page-art.ts` | `article('article')` |
| `src/pages/sitemap.xml.ts` | `EN_LASTMOD.postDentalSerpEn = '2026-12-21'` (см. п. 4) |
| `scripts/check-post-dental-serp-en.mjs` (новый), `package.json` | новый чек в цепочке после `check-post-dental-ru` |
| `scripts/check-en-1.mjs` | счётчики 26→27 EN-страниц и 20→21 с lastmod |

Чешская и русская статьи, их данные, hreflang не менялись. Новая запись в sitemap — автоматическая.

## 2. Таблица «поле cs → английский текст» (для проверки автором)

| Поле (cs) | Английский текст |
|---|---|
| lead / perex | On 15 November 2026 I went through the first 30 organic results for the Czech query “stomatologie v Praze” on Google.cz and Seznam.cz and counted what dental clinic websites contain. Only 8 of 46 distinct domains appeared in both engines. This is a descriptive sample, not market research. |
| Строка под лидом | The query is Czech: “stomatologie v Praze” means “dentistry in Prague”. Results for an English query would differ. |
| Дата данных | Data collected on 15 November 2026. |
| findings (7), H2 «What are the main findings?» | пункты 1–7 из data-файла: 8 of 46 (17%); каталоги 12/30 (40%) и 2/30 (7%); клиники 25/30 (83%) и 17/30 (57%); 13% без H1; 64% JSON-LD, 5% FAQPage; 17% без canonical, 14% без meta description; 0 из 10 измеримых страниц с чётким коротким ответом, 3 частично |
| methodItems (4 поля, `dl`) | Query / Date and device / Sample / Checks |
| methodSteps (5) | в `<details>` «Detailed steps (expand)» |
| «Что вокруг органики» | H2 «What appeared around the organic results?»: AI overview + реклама + карты на Google.cz; реклама, Mapy.com, Seznam AI overview между 2 и 3 результатом |
| «Откуда 30 результатов» | 25/2/3 (24 уникальных сайта, один дважды) и 17/12/1; «I do not name the websites.» |
| Таблица | Indicator / Google (24 sites) / Seznam (17 sites); значения как в cs |
| Stacked chart | «Composition of the 30 results» + видимое текстовое дублирование под графиком |
| Графики | «Catalog share of the 30 results», «Structured data on websites», «What was missing on the pages», «Domain overlap between Google.cz and Seznam.cz» (формат «7%» без пробела) |
| «Чего не показывает» | H2 «What does this observation not show?» + источник Google (ranking-systems-guide), checked 21 December 2026 |
| 4 шага проверки | H2 «How can you check your own website?» + источник url-structure |
| FAQ (4) | 47/56/45/46 слов; ответ 4 — про AI features, источник ai-features |
| Цитирование | H2 «How can this data be cited?» (простой `<p>`, не `.answer`) |
| Раскрытие, K7, CTA | как в ТЗ; одна кнопка «Free audit» → `/en/free-audit/` |

## 3. Числа с неподтверждённой базой ([?1])

Оставлены как в cs, без пересчёта и с той же формулировкой базы: **64 %** (JSON-LD), **5 %** (FAQPage), **13 %** (нет H1), **17 %** (нет canonical), **14 %** (нет meta description). Они не сходятся с таблицей (FAQPage в таблице: 2 + 1 из 41 сайта ≈ 7 %), поэтому их подтвердите. Ещё: «83 %» и «57 %» посчитаны от 30 результатов (25/30, 17/30); «17 %» перекрытия — 8 из 46. «56 URL» в английском тексте не используется ([?2]).

## 4. Отклонения от ТЗ / побочные эффекты

1. **Title без бренда «| Eranosian»**: ТЗ даёт ровно 50 знаков, `check-meta-lengths` ограничивает 50 с суффиксом. Взял как в ТЗ — у остальных EN-статей бренд в Title есть.
2. **Обложка и OG** — чешские файлы; на них чешская подпись «„stomatologie v Praze“: 2 × 30 výsledků». Не менял, как в ТЗ.
3. **sitemap/check-en-1**: чек требует `lastmod` у каждой EN-страницы с видимой датой, поэтому добавлена запись в `EN_LASTMOD` (2026-12-21) и поправлены счётчики в `check-en-1.mjs`. Когда выставите реальные даты — поправьте и `EN_LASTMOD`.
4. Пересчёт «103 addresses in 4 languages» **не понадобился**: страница EN-only, в 4-языковой счёт не входит (проверено).
5. Слово «guarantee» в тексте заменено на «promise» (в чеке запрещено).
6. Страница `Related`: единственная карточка — `/en/blog/service-page-accounting-firm/` (статья про бухгалтерские фирмы). Тематически слабое совпадение (разные ниши, общее — «страница услуги»); поэтому в моём `moreLead` прямо сказано «A related article on writing service pages (for accounting firms).» Подумайте, оставлять ли её.
7. Читаемое время считается по общему размеру данных (формула как у остальных EN-статей).

## 5. Графики и склейка чисел

В stacked-графике добавлены невидимые разделители и видимый текст «Google.cz: 25 clinic websites, 2 catalogs, 3 institutions. Seznam.cz: 17 clinic websites, 12 catalogs, 1 institution.». Текст графика без CSS: `Google.cz / 25 / 2 / 3 / Seznam.cz / 17 / 12 / 1` — склейки «2523»/«17121» нет (на странице проверено поиском).

**Исправление склейки в cs-графике (вне ТЗ, не сделано):** тривиально, ~1 строка в `PostWeakSeoDentalCsPage.astro` (добавить `<span class="sr-only"> </span>` после числа в сегменте, как здесь) плюс при желании строка текстового дубля под графиком. Риск минимальный, сборка и чеки не затронуты.

## 6. Результаты теста интерактива (Playwright, 320 px)

| Проверка | Результат |
|---|---|
| 0 отмечено | «Several points are open:» + 7 подсказок |
| 3 отмечено | «Several points are open:» + 4 подсказки |
| 5 отмечено | «Most points are ticked. These are still open:» + 2 подсказки |
| 7 отмечено | «All seven points are ticked. Re-check them after each major site update.», списка нет |
| «Start again» | чекбоксы сняты, результат очищен, фокус на первом чекбоксе |
| Без JS | блок скрыт, виден только текст noscript |
| 320 px | горизонтальной прокрутки нет (scrollWidth 320) |
| Клавиатура | Space ставит галочку, фокус виден |
| Сеть / хранилище / аналитика | внешних запросов и не-GET: нет; localStorage/sessionStorage: 0; в скрипте нет fetch/XHR/storage/аналитики |
| Структура | H3 внутри H2 «How can you check your own website?», после 4 шагов и до FAQ; fieldset+legend; `aria-live="polite"`; кнопок-CTA в блоке нет |

## 7. Чек-лист приёмки

Build EXIT 0; URL верный, hreflang-пары нет; Title 50, Description 125, один H1; 11 H2, ответы под H2: 42/44/58/46/60/47/40/43, FAQ 47/56/45/46 (все в 40–60); запрещённых слов, названий сайтов, цен нет; JSON-LD разбирается (WebPage, BlogPosting, FAQPage; Article-узла и запрещённых типов нет); в `/en/blog/` группа «Dental practices» с карточкой; в «Further articles» — одна карточка.

Для публикации скажите «закоммить и запушь».
