# Отчёт: статья «Soukromá klinika v Praze: Google a Seznam» (ТЗ 23.12.2026)

URL: `/blog/soukroma-klinika-praha-google-seznam/` (только cs, без hreflang), ключ роута `blogPrivateClinicsSerp`.
`npm run build` — EXIT 0; новый `check-post-private-clinics-serp-cs.mjs` проходит с одним WARNING (плейсхолдер даты, см. ниже). **Ничего не закоммичено и не запушено** (по ТЗ).

## Файлы
| Файл | Что |
|---|---|
| `src/data/post-private-clinics-serp-cs.ts` (новый) | все тексты дословно по ТЗ, данные графиков, флаги автора |
| `src/views/PostPrivateClinicsSerpCsPage.astro` (новый) | страница |
| `src/lib/schema-post-private-clinics-serp.ts` (новый) | WebPage + BlogPosting + FAQPage (BreadcrumbList, Person, WebSite добавляет layout) |
| `scripts/check-post-private-clinics-serp-cs.mjs` (новый), `package.json` | проверка в цепочке сборки |
| `src/i18n/routes.ts`, `src/i18n/meta.ts` | маршрут, ONLY_LANGS `['cs']`, родитель `blog`; Title (47), Description (122), H1 (66) по ТЗ |
| `src/pages/[...slug].astro`, `src/lib/page-art.ts` | подключение, иллюстрация-статья |
| `src/data/toc-ids.ts` | ids всех H2: weby, kdo, nad, titulky, blog, plyne, metoda, faq, dalsi-clanky |
| `src/data/blog-posts.ts` | карточка статьи (дата пустая, `draft: true`) и группа блога «Soukromé kliniky» |
| `src/styles/global.css` | 4-й цвет столбца, широкие подписи строк (`.stack-chart--wide`), в конец файла |
| Sitemap | автоматически (страница в `sitemap.xml`) |

## Сверка цифр ([?6])
Доступ к таблице автора есть (артефакт «SERP Soukromá klinika Praha (Google + Seznam)»), все цифры пересчитаны программно из её данных. **Расхождений нет:**
домены Google 28, Seznam 24, общих 12, всего 40 (30 %); страниц Google 31, результатов Seznam 36; weby klinik 29/31 (Google), 19/36 (Seznam); katalogy 1 и 15, firmy.cz на Seznamu 5; městská část по 1, Facebook 1; титулки 50–70 знаков: 11 из 31 и 14 из 35 (короче: 16 и 19); описание отсутствует: 5 и 2; в диапазоне 120–160: 16 из 26 и 18 из 33; блог 15 + 8 только новинки + 8 нет; FAQ-раздел 4 из 31; FAQPage 0 и 2; JSON-LD есть у 17 из 31 и 29 из 35; MedicalClinic/MedicalOrganization 4 и 6 (из них 3 на сайтах клиник); порядок блоков SERP (Google: реклама, AI Overviews, карты, органика = 4-й блок; Seznam: реклама, Mapy.com, органика = 3-й).
Длины ответов: H2 — 46, 47, 46, 50, 43, 49, 42 слов; FAQ — 45, 42, 43, 44, 43, 48 (все 40–60).

## Что осталось автору
1. **Дата сбора данных**: в `src/data/post-private-clinics-serp-cs.ts` константа `SERP_DATUM = '__DATUM__'`. Сейчас текст выводит «__DATUM__» в двух местах (подпись под графиками и источник под «Jak jsem výsledky sbíral?»), проверка выдаёт WARNING. Впишите дату вида `15. 12. 2026`.
2. **Даты статьи**: `POST_PRIVATE_CLINICS_SERP_PUBLISHED` и `_UPDATED` пустые; пока пустые, даты нет ни в тексте, ни в разметке.
3. **Публикация**: `POST_PRIVATE_CLINICS_SERP_DRAFT = true` — карточка статьи не показывается в списке блога и в «Související»; после проверки поставьте `false` (вместе с датами). Саму страницу сборка создаёт и сейчас (она в `sitemap.xml`); если выкладывать `dist` до установки дат, статья откроется по адресу, но без даты.
4. **Цитата** (21 слово, [?2]) стоит по умолчанию из ТЗ, после блока «Co z toho plyne…».

## Соответствие ТЗ
2 графика (составные полосы на HTML/CSS, без библиотек, тот же `stack-chart`, что в статье про слабое SEO): у каждого заголовок, подписи чисел, `role="img"` + `aria-label` и текстовая таблица для скринридеров (скрытая), на 320 px горизонтальной прокрутки нет; ровно 1 цитата, 1 CTA-кнопка (открывает ту же модалку, ссылка на `/audit-zdarma/`), 6 FAQ, 7 H2 + «Časté dotazy» + «Další články»; `<details>` закрыт по умолчанию и открывается с клавиатуры (Enter проверен); ссылок на статьи в тексте нет, только 2 карточки «Další články» (слабое SEO у стоматологии, каналы для стоматологий) [?4]; ссылка на `/seo-pro-soukrome-kliniky-praha/` в финальном абзаце есть [?3]; блок «Našli jste chybу?» как в SERP-статьях [K7]; JSON-LD: WebPage, BlogPosting (author = Person, publisher = Person, без дат), BreadcrumbList, FAQPage (6 вопросов = видимому тексту), Person, WebSite; Dataset/Review/Rating нет.

## Отклонения от ТЗ и причины
1. **Страница клиник (§5): карточка не добавлена.** Блок «Další články» на `/seo-pro-soukrome-kliniky-praha/` по вашей просьбе удалён 22.12.2026 (статей не было), а ТЗ требует «ничего больше не менять». Верну блок с карточкой этой статьи, когда скажете.
2. **Обложки и OG-картинки нет:** ТЗ её не даёт; в статье нет `post-cover`, OG стандартный `og-card.png`, у карточки в блоге нет картинки. Если нужна обложка — пришлите.
3. **Дисклеймер автора о предложении услуг** (как в статье про слабое SEO: «Автор предлагает SEO-услуги…») не добавлен, так как его нет в ТЗ; вместо него K5 «Poznámka autora».
4. **Заголовок финального блока** в ТЗ не задан, поэтому блок CTA без заголовка: абзац из ТЗ и кнопка.
5. **Группа блога «Soukromé kliniky»** добавлена, потому что статья иначе не попала бы ни в один раздел блога (пока в черновике группа не показывается).
6. **Текст ТЗ не менял:** «Bezplatný audit webu najde technické chyby a pošlu ho do 24 hodin» — фраза грамматически неточная («pošlu ho»), оставлена дословно; проверьте формулировку.
