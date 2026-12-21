# Отчёт: исследование перед английской адаптацией «слабое SEO конкуренции, stomatologie v Praze» (21.12.2026)

Режим: только чтение. Файлы сайта не менялись, ничего не публиковалось и не пушилось (этот файл — единственное новое). Интернет использован только для трёх официальных страниц Google (п. 6). Все числа взяты из исходников (`src/data/post-weak-seo-dental-cs.ts`, build в `dist/`), а не из пересказа в брифе.

---

## 1. Чешская статья: опись

**Где лежит**

| Что | Файл |
|---|---|
| Ключ / роут | `postWeakSeoDental` в `src/i18n/routes.ts` стр. 62: cs `/blog/slabe-seo-konkurence-zubni-ordinace/`, ru `/ru/blog/slabaya-seo-konkurenciya-stomatologii/`; **en `/en/blog/why-dental-practices-with-weak-seo-rank-ahead/` и uk уже зарезервированы в ROUTES**, но страниц нет (сейчас `ONLY_LANGS.postWeakSeoDental = ['cs', 'ru']`, поэтому en/uk-страницы не собираются; чтобы собрать en, нужно изменить эту строку) |
| Данные | `src/data/post-weak-seo-dental-cs.ts` (экспорт `POST_WEAK_SEO_DENTAL_CS`, `_PUBLISHED = 2026-11-04`, `_MODIFIED = 2026-12-20`, задаётся вручную) |
| View | `src/views/PostWeakSeoDentalCsPage.astro` |
| Schema | `src/lib/schema-post-weak-seo-dental.ts` (WebPage + BlogPosting + FAQPage + отдельный `Article` `#audit-article`, добавлен 21.12 по просьбе автора, только для cs) |
| Check | `scripts/check-post-weak-seo-dental-cs.mjs` (в цепочке `package.json`), плюс RU: `check-post-dental-ru.mjs` |
| Реестр блога | `src/data/blog-posts.ts` стр. 109 (cs) и 110 (ru); группа «Zubní ordinace» (стр. 228), блок «Výzkumy» (`RESEARCH_BLOCK`, стр. 162) |
| TOC | `src/data/toc-ids.ts` стр. 60: `zjisteni, zpusob, okoli, puvod, nalezy, grafy, nevyplyva, kontrola, faq, citace, dalsi-clanky` |
| Meta | `src/i18n/meta.ts`, `META.postWeakSeoDental`; cs-title «Stomatologie v Praze: co jsem zjistil \| Eranosian», cs-description «K 15. 11. 2026 jsem na Googlu a Seznamu prošel po 30 výsledcích dotazu „stomatologie v Praze“ a spočítal, co mají weby ordinací.» **В meta en есть только заглушки** («Weak SEO competitors of dental practices») |
| Обложка / OG | `/images/blog/slabe-seo-konkurence-zubni-ordinace.webp`, `og-slabe-seo-konkurence-zubni-ordinace.png` |

**Заголовки дословно (порядок блоков в build)**

- H1: Co jsem zjistil ve výsledcích Googlu a Seznamu pro „stomatologie v Praze“
- Hero: byline (Autor · Aktualizováno 20. 12. 2026 · Čtení N min), две строки «Aktualizace» (20. 12. 2026 и 15. 11. 2026), lead (абзац-резюме)
- H2 Jaká jsou hlavní zjištění? (нумерованный список из 7 пунктов)
- H2 Jak jsem dotaz „stomatologie v Praze“ zkoumal? (answer + `dl` из 4 пунктов + `<details>` «Podrobnější postup (rozbalit)» со списком из 5 шагов)
- H2 Co se zobrazilo kolem organických výsledků?
- H2 Odkud pocházelo 30 výsledků na Googlu a na Seznamu?
- H2 Co jsem našel na webech zubních ordinací? (answer, таблица, 2 строки примечаний, stacked-график, цитата)
- H2 Jak vypadají data v grafech? → H3 Podíl katalogů ve 30 výsledcích; H3 Strukturovaná data na webech; H3 Co na stránkách chybělo; H3 Překryv domén Google.cz a Seznam.cz
- H2 Co z tohoto pozorování nevyplývá? (+ источник Google)
- H2 Jak si svůj web zkontrolovat sám? (4 шага + источник Google)
- H2 Časté otázky → 4 H3
- H2 Jak data z tohoto pozorování citovat? (mailto, «Návrh citace»)
- Закрывающий блок без H2: дисклеймер, «Našli jste chybu? Napište mi.», CTA «Chcete, aby byl web vaší zubní ordinace srozumitelný pro Google i AI?» + одна кнопка на `/seo-pro-zubni-ordinace-praha/`
- H2 Další články → 4 H3-карточки (channels, FAQ, mapy, Brno)

**Все числа и где стоят (точные значения из данных)**

| Число | Где |
|---|---|
| 30 + 30 результатов, 15. 11. 2026, ноутбук, Praha, Google в русском интерфейсе | `methodAnswer`, `methodLine`, FAQ |
| 56 URL, 46 доменов, 8 общих (17 %), 38 только в одном | lead, findings 1, methodItems «Vzorek», график пересечения. **В исходниках 15.11 этих «56 URL» не было, это число пришло из брифа 20.12**; в старом тексте было «8 webů ze 46 různých» |
| Каталоги Google 2/30 (7 %), Seznam 12/30 (40 %) | origin, findings 2, график 1, FAQ 3 |
| Сайты клиник: Google **25 результатов (24 сайта)**, Seznam **17 (17 сайтов)**; институции 3 и 1 | origin, stacked-график (25/2/3 и 17/12/1), findings 3 (83 % и 57 %) |
| 13 % без H1; 64 % JSON-LD; 5 % FAQPage; 17 % без canonical; 14 % без description; 36 % без JSON-LD (расчёт 100−64) | **только из брифа 20.12**, в исходных таблицах их нет (`findings` 4–6, графики 2–3) |
| 0 из 10 с коротким ответом на странице услуги, частично 3 | find, findings 7, цитата, таблица (0/2/2 и 0/1/5 → 3 частично, **совпадает**) |

Расхождения внутри самой статьи (оба значения, как просили):
1. **FAQPage:** таблица — Google 2 + Seznam 1 = 3 сайта на 41 сайт клиник (≈ 7 %); finding 5 и график — «5 %» (база и знаменатель не указаны). Не совпадает, нужна база от автора.
2. **JSON-LD:** таблица — 17/24 и 11/17 = 28 из 41 (≈ 68 %); finding/график — 64 % «клиник и институций» (другая база, не подтверждено).
3. **60 vs 56:** в данных «30 + 30 результатов» и «46 доменов»; 56 URL объяснён нами как «после удаления повторяющихся адресов» — **это моя формулировка из 20.12, автор её не подтвердил**.

**Таблица «клиники по движкам» (ячейки полностью)** — заголовок: «Ukazatel | Google (24 webů) | Seznam (17 webů)»

| Ukazatel | Google (24) | Seznam (17) |
|---|---|---|
| Stránka s FAQ: ano / částečně | 7 / 1 | 3 / 0 |
| Blog: ano / částečně | 12 / 3 | 8 / 1 |
| Strukturovaná data: ano | 17 | 11 |
| Značka FAQPage | 2 | 1 |
| Krátká odpověď na stránce služby (měřitelné výsledky: 4 / 6): ano / částečně / ne | 0 / 2 / 2 | 0 / 1 / 5 |

Примечание к таблице (дословный смысл): blog = раздел сайта, на который ведёт меню или футер; FAQ = общая страница вопросов-ответов; короткий ответ = 2–3 предложения вверху страницы услуги, «частично» ≠ «да»; разметка считается по исходному коду, добавленная скриптом могла остаться незамеченной.

**Блок «Podrobnější postup»**: нативный `<details class="serp-details">` + `<summary>`, внутри `ol.steps` из 5 шагов. **Работает без JS** (браузерный элемент), содержимое есть в HTML. Для crawler свёрнутый текст остаётся в DOM.

**Блок цитирования и К-правила.** Расшифровки «K-правил» в репозитории нет (бриф-источники вне репо). По комментариям в коде: K5 = дисклеймер автора перед CTA (сейчас «Autor studie nabízí SEO služby pro zubní ordinace. Studie je popisná a nehodnotí kvalitu jednotlivých webů.» вместо прежнего «Jsem SEO specialista…»); K7 = «Našli jste chybu? Napište mi.» (ссылка на контакт); K4 = строка-источник с датой к утверждениям про Google; K9 = **не повторять счётчики и цифры из статьи-наблюдения в других статьях**; K2/K3 = коды серий статей. Цитата — один plain `<blockquote cite=…>` + `QuoteCaption`, без Quotation-разметки. Даты: опубликовано 2026-11-04 (первое), последняя правка 2026-12-20; byline показывает только «Aktualizováno». Строка «Aktualizace 15. 11. 2026: původní pozorování z 31. 10. 2026 (14 webů) jsem nahradil širším vzorkem…» и новая от 20.12.

---

## 2. Графики

**Как построены.** Это не компонент, а разметка во view (`PostWeakSeoDentalCsPage.astro`) с данными из data-файла:

1. **Stacked «Složení 30 výsledků»** (из 15.11): HTML + CSS (`.stack-chart*`, flex-сегменты, цвет: синий / штриховка / серый). Строки `aria-hidden`, весь график — `role="img"` на группе с полным `aria-label` («Složení 30 výsledků …: Google: weby ordinací 25, katalogy 2, instituce 3; Seznam: …»). Есть легенда (aria-hidden) и `figcaption`. Подписи **захардкожены в data (чешский)**, числа в сегментах — raw.
2. **Три горизонтальных бара** (`.serp-chart*`, 20.12): HTML + CSS, ширина бара `width: N%`, значение справа «7 % (2 z 30)». Alt = `aria-label` на группе, `figcaption` отдельно. Формат: `{value} %` с обычным пробелом (cs-typo делает неразрывный).
3. **Диаграмма Венна**: inline SVG, `role="img"`, `<title>` + `<desc>`, цифра «8» и подписи «jen Google.cz / jen Seznam.cz / v obou» (подписи из data, «Google.cz», «Seznam.cz» **и цифра 8 жёстко в view**).
4. Текстового дубля-таблицы нет, кроме основной таблицы метрик; состав выдачи продублирован в тексте (`originAnswer`), остальные графики дублируют только alt/figcaption.

**«2523» и «17121» — баг или нет?** **Не баг отображения.** В браузере сегменты — три отдельных цветных блока (25 | 2 | 3 и 17 | 12 | 1; я проверил скриншотом и измерением: шириной 576/47/70 px и 391/277/26 px на 900 px, на 320 px — 179/24/24 и 118/84/24, ничего не слипается). Но в DOM числа лежат в соседних `<span>` без разделителя, поэтому **любой текстовый экстрактор без CSS (AI-пересказ, часть парсеров, reader-режим) склеивает их в «2523» и «17121»**. Строки помечены `aria-hidden`, поэтому для скринридеров ошибки нет (читается `aria-label`). Для EN-адаптации: добавить невидимый разделитель (или перейти на `<ul>`), либо дублировать числа в обычном тексте/таблице под графиком.

**Язык и подписи.** Все тексты берутся из `C.chartRows / chartLegend / chartCaption / charts.*`, то есть для EN достаточно нового data-файла. Жёстко в view: «Google.cz», «Seznam.cz», «8» в SVG, id `venn-title/venn-desc`, класс `.serp-*`. Формат чисел: проценты «7 %» (cs, пробел). Для EN: «7%», дата «15 November 2026».

---

## 3. 24 / 25

В данных это **не расхождение, а два разных знаменателя**: `originAnswer`: «Z 30 výsledků na Googlu bylo **25 z webů ordinací a klinik (24 webů)**» — то есть **25 результатов принадлежат 24 сайтам (доменам)**: один сайт попал в топ-30 Google дважды (двумя адресами). Метрики в таблице считаются **на сайт** (знаменатель 24), доли «83 %» и «57 %» — **на результат** (25/30 и 17/30). Сеть клиник или причина дубля **в данных не указаны**, прямого объяснения («какой сайт», «сеть или две страницы») не найдено. Параллельный прецедент: в статье про Брно прямо написано «jeden z nich dvakrát». На Seznam 17 результатов = 17 сайтов. Читателю EN это нужно объяснить одной фразой (или перейти на единую единицу).

---

## 4. Чешские элементы, которые нельзя перенести как есть

| Элемент | Где | Что объяснить англоязычному читателю |
|---|---|---|
| Запрос «stomatologie v Praze» | H1, везде | Это чешский запрос («dentistry in Prague»), буквально набранный на чешском; английский запрос даст другую выдачу. Оговорка «Czech-language query» в начале (вопрос 5 автору) |
| Seznam.cz и его доля | весь текст, графики | Чешский поисковик; **доли рынка в статье нет** (не добавлять без источника) |
| Google.cz в русском интерфейсе | `methodAnswer` | Выдача сняла на google.cz с интерфейсом на русском; для EN: «interface language: Russian» плюс оговорка, что язык интерфейса может влиять |
| Mapy.com, Seznam AI, «přehled AI» | `aroundAnswer` | Mapy.com и Seznam AI — продукты Seznam; в блоке выдачи Seznam |
| Каталоги/порталы | **не названы** («Názvy webů neuvádím»), только «katalogy» | Объяснить, что в Чехии каталоги врачей и клиник занимают заметную долю выдачи Seznam; названия не называть (правило нейтральности) |
| «Weby ordinací a klinik», «instituce (nemocnice, pojišťovny)» | origin | Pojišťovna = health insurer; ordinace = (small) practice vs clinic |
| «Zubní ordinace» | везде | dental practice |
| Komora (палата), «lékař ordinace schvaluje text» | в этой статье **есть только** «Text o léčbě musí schválit lékař ordinace» (check, шаг 2); слова «komora» в статье нет (она в подборщике каналов) | Для EN: что значит «approved by the practice's doctor»; ссылок на законы нет |
| Юридические опоры | **не найдено** | Нет |
| Ссылки только на чешские страницы | related (channels, FAQ, mapy, Brno), CTA `/seo-pro-zubni-ordinace-praha/`, `/o-mne/`, `/kontakt/` | EN-версий нет (см. п. 7): либо ссылаться на cs с пометкой, либо на общие EN-страницы |
| «Autor studie nabízí SEO služby pro zubní ordinace» | дисклеймер | Перевод без изменений, но `Czech practices` |
| Источники Google | `developers.google.com/...` (английские по умолчанию) | Уже английские |
| Формат дат «15. 11. 2026» | везде | EN: «15 November 2026» |

---

## 5. Прецеденты EN-адаптаций

Их **4**, все EN-only без пары (см. комментарии `routes.ts` стр. 52–55 и `ONLY_LANGS`):

| Ключ | URL | Данные / view |
|---|---|---|
| `postLangVersionsEn` | `/en/blog/czech-and-english-website-versions-translation-agency/` | `post-lang-versions-en.ts` / `PostLangVersionsEnPage.astro` |
| `postNoEnquiriesEn` | `/en/blog/translation-agency-website-no-enquiries/` | `post-no-enquiries-en.ts` / `PostNoEnquiriesEnPage.astro` |
| `postAccNoEnquiriesEn` | `/en/blog/accounting-firm-website-no-enquiries/` | `post-acc-no-enquiries-en.ts` / `PostAccNoEnquiriesEnPage.astro` |
| `postAccServicePageEn` | `/en/blog/service-page-accounting-firm/` | `post-acc-service-en.ts` / `PostAccServicePageEnPage.astro` |

**Устройство.** Регистрация: `routes.ts` (en-only роут + `ONLY_LANGS: ['en']`), `META` (только en), `blog-posts.ts` (lang 'en'), `[...slug].astro` (`props.key === '…' && props.lang === 'en'`), `page-art.ts`, группы блога. Byline: «Author: <a /en/about/>Arsenii Eranosian</a> · Published: 29 November 2026 · Updated: 29 November 2026 · Reading time: 6 min» (**формат даты «29 November 2026»**, `MONTHS[]` во view). «Related articles» — `RelatedPosts lang="en"` с **одной карточкой** + `moreLead` («Another article on …»). K5: «I am an SEO specialist, so my assessment may be biased.»; K7: «Found a mistake?» + ссылка на `/en/contact/`; цитата: `QuoteCaption lang="en"` («SEO and GEO/AEO specialist»). Один `btn--primary` на нишевую страницу (accounting/translation), блок «Sources» с датой проверки. Раздел «Frequently asked questions» + FAQPage.

**/en/blog/**: индекс **есть и отдаёт страницу** (`dist/en/blog/index.html`, без noindex, canonical на себя), с группами «Translation agencies» и «Accounting firms». Строка `.htaccess` с 301 на `/en/` **удалена 28.11.2026**; остался только 301 для `/uk/blog/`. Дентальной группы в EN-блоге нет.

**JSON-LD.** EN-адаптации: WebPage + BlogPosting + FAQPage + BreadcrumbList + глобальные Person/WebSite/ImageObject (`schema-post-en-funnel.ts`). Чешская статья: то же + дополнительный `Article #audit-article`.

**Переключатель языков.** На EN-статье: cs → `/` (главная), ru → `/ru/`, uk → `/uk/` (парной страницы нет, ведёт на главную языка), en — текущая (`aria-current`).

**hreflang.** Подтверждено: у 4 EN-адаптаций **нет ни одного** `<link rel="alternate" hreflang>`, и в sitemap нет `xhtml:link`. Для новой адаптации по конвенции пары нет. Нюанс: у cs-статьи сейчас пара cs ↔ ru + x-default (из 19.12); en в пару не пойдёт, пока в `ONLY_LANGS`/`langsFor` явно не добавить (см. риски).

---

## 6. Официальные страницы Google (проверено 21.12.2026)

Страницы открыты, 200. **Дату «Last updated» получить не удалось ни на одной (в извлечённом тексте её нет, возможно, потеряна как элемент оформления).** Даты из чешской статьи (10.12.2025 для ranking-systems и ai-features, 21.10.2026 для url-structure) **не подтверждены**, перед публикацией их нужно сверить вручную в браузере.

1. https://developers.google.com/search/docs/appearance/ranking-systems-guide — «A guide to Google Search ranking systems». Суть: автоматические системы смотрят на множество факторов и сигналов; описаны основные системы (BERT, RankBrain, neural matching, passage ranking, дедупликация, site diversity, spam detection); ряд прежних систем (Helpful Content, Panda, Penguin, Hummingbird) влиты в core; системы работают на уровне страницы, сайтовые сигналы добавляются.
2. https://developers.google.com/search/docs/appearance/ai-features — «Optimizing your website for generative AI features on Google Search». Суть: обычные SEO-практики остаются в силе для AI Overviews и AI Mode; есть раздел «Mythbusting …: what you don't need to do»: не нужны отдельные файлы или «особая» разметка, «chunking», переписывание текста под ИИ; про структурированные данные страница говорит, что они не обязательны для генеративного поиска и особой schema.org-разметки не требуется (рекомендует их для rich results). Это совпадает с ответом в чешской статье (FAQ 4).
3. https://developers.google.com/search/docs/crawling-indexing/url-structure — «URL structure best practices for Google Search». Суть: нужны корректные, сканируемые URL; рекомендуется использовать читаемые слова вместо длинных числовых ID; дефисы вместо подчёркиваний, меньше параметров, регистр, локали. Совпадает с шагом 3 чеклиста.

---

## 7. Ссылки

Собрано в `dist/` (**наличие подтверждено в сборке; живой HTTP-статус на хостинге не проверялся**, интернет по границам брифа только для Google): `/en/free-audit/`, `/en/consulting/`, `/en/3-month-start/`, `/en/full-seo/`, `/en/maps/`, `/en/seo-and-geo/`, `/en/case-studies/` (+ 7 кейсов, в т. ч. `seo-translation-agency-half-year`), `/en/reviews/`, `/en/faq/`, `/en/about/`, `/en/contact/`, `/en/blog/`, `/en/seo-for-accounting-firms-prague/`, `/en/seo-for-translation-agencies-prague/`.

**EN-страницы про стоматологию: нет.** `nicheDental` и `nicheDentalBrno` имеют зарезервированные en-пути в ROUTES, но **не собираются** (`dist/en/seo-for-dental-practices-prague/` не существует); также нет `/en/blog/dentistry-on-maps-what-i-found/`. Подтверждает исследование от 28.11: английских ниш, кроме бухгалтерии и переводов, нет.

Какие EN-страницы могли бы ссылаться на новую статью (только перечень): индекс `/en/blog/` (нужна новая группа «Dental practices»), EN-главная/`/en/seo-and-geo/` (по желанию), блоки «Related» четырёх EN-статей (по смыслу они про другие ниши; прямой тематической связки нет).

---

## 8. Риски (описание, без решения)

- **K9 / дубль-doorway cs ↔ en.** Правило K9 запрещает повторять счётчики между статьями; EN-адаптация несёт те же числа, но без hreflang-пары. Если EN без пары, она индексируется как отдельный документ того же исследования на другом языке; если с парой, нужно менять конвенцию (и `ONLY_LANGS`, `langsFor`, check-скрипты). В статье уже есть ru-пара, к которой en не подключён.
- **YMYL (стоматология).** Статья нейтральна, без медицинских утверждений; шаг 2 чеклиста говорит, что текст о лечении утверждает врач. Для EN остаётся то же правило.
- **Реклама медицинских услуг.** Юридическая оценка вне моей компетенции; в статье нет утверждений об эффективности лечения и нет названий клиник. Для иностранной аудитории нужно решить, не воспринимается ли статья как реклама услуг для пациентов (аудитория — владельцы клиник, не пациенты).
- **Нет подтверждённого англоязычного спроса.** В исходниках данных о запросах/трафике на английском нет; единственная EN-ниша с тестом — переводческие агентства (результаты не проверены).
- **Правило «volno»** (свободные слоты / «niche is free») в статье не используется; в check-скрипте слово `volno` запрещено, в EN не переносить.
- **Данные, не подтверждённые в исходниках:** 56 URL, 13 % H1, 64 % JSON-LD, 5 % FAQPage, 17 % canonical, 14 % description (из брифа 20.12), даты Google-страниц (п. 6). Перенос в EN удвоит возможную ошибку.
- **Чисто технически:** подписи stacked-графика в «голом» тексте склеиваются (п. 2); русский интерфейс Google в методике нужно объяснить (п. 4).

---

## Вопросы автору (с моими предложениями)

1. **Аудитория.** Предложение: «English-speaking owners and managers of dental clinics in Prague and Czechia (including foreign-owned clinics) and those who commission their websites». Согласны?
2. **Размещение.** Как у 4 EN-адаптаций: en-only, без hreflang-пары, в `/en/blog/`, новая группа «Dental practices» в EN-индексе. Предложение: да, так.
3. **H1 и slug** (варианты):
   - A. H1: «What I found in Google and Seznam results for “stomatologie v Praze” (dentistry in Prague)»; slug `/en/blog/dentistry-in-prague-google-seznam-results/`
   - B. H1: «Dentistry in Prague: what Google.cz and Seznam.cz show for a Czech query»; slug `/en/blog/dentists-prague-google-seznam-what-i-found/`
   - C. H1: «How dental clinics in Prague appear on Google.cz and Seznam.cz: a data audit, November 2026»; slug `/en/blog/dental-clinics-prague-serp-audit/`
   Резервный slug из ROUTES (`why-dental-practices-with-weak-seo-rank-ahead`) для этой темы не годится: он про «слабое SEO», которого в тексте больше нет. Моё предложение: вариант C.
4. **Формат даты.** «15 November 2026» (как в 4 EN-статьях), byline «Published: … · Updated: …».
5. **Оговорка «Czech-language query».** Предложение: да, одна строка под lead: «The query is Czech: “stomatologie v Praze” means “dentistry in Prague”. Results for an English query would differ.»
6. **От себя:** подтвердить база расчёта 5 % FAQPage и 64 % JSON-LD, 56 URL, 4 даты Google-документации, объяснение 25/24 (какой домен дважды).

---

## Чеклист отчёта

- [x] Точные числа и таблица из исходников (расхождения указаны)
- [x] Метки графиков: не баг рендера, баг экстракции текста (склейка «2523»)
- [x] Объяснение 24 / 25 (25 результатов на 24 сайта; какой именно сайт: «в данных нет»)
- [x] Список чешских элементов с пометками
- [x] Схема размещения 4 EN-адаптаций
- [x] URL официальных страниц Google (даты на страницах: «не найдено», требуется ручная проверка)
- [x] Ответы на вопросы автору (предложения)
