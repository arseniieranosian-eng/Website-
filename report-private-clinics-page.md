# Отчёт (B): страница «SEO pro soukromé kliniky Praha» + интерактив (ТЗ 22.12.2026)

Статус: сделано, `npm run build` — EXIT 0 (новый `check-page-private-clinics-cs.mjs` в цепочке). **Не закоммичено и не запушено** (по ТЗ). `dist.zip` приложен.

URL: `/seo-pro-soukrome-kliniky-praha/`, только cs, без hreflang. Ключ роута `nicheClinics` (конвенция проекта: все коммерческие страницы ниш называются `niche*`; от этого зависят автоматическое оглавление, footer и общая разметка).

## 1. Файлы
| Файл | Что |
|---|---|
| `src/data/page-private-clinics-cs.ts` (новый) | тексты, цены, 6 FAQ, данные интерактива; даты-заглушки, статус «volno» |
| `src/views/PagePrivateClinicsCsPage.astro` (новый) | страница |
| `src/components/ClinicCheck.astro` (новый) | интерактив (vanilla JS, `is:inline`, noscript) |
| `src/lib/schema-page-private-clinics.ts` (новый) | WebPage + Service + FAQPage (остальное добавляют layout и `schema-service.ts`) |
| `scripts/check-page-private-clinics-cs.mjs` (новый), `package.json` | проверка в цепочке сборки |
| `src/styles/global.css` (в конец) | только свои классы `.clinic-check*` |
| `src/i18n/routes.ts` | `ROUTES.nicheClinics`, `NICHE_READY`, `ONLY_LANGS: ['cs']`, группа в `NICHE_GROUPS` (footer) |
| `src/i18n/meta.ts` | META только cs (Title 46, Description 121, H1 66 знаков) |
| `src/pages/[...slug].astro`, `src/lib/page-art.ts` | подключение; иллюстрации `article` + `audit` |

Имена файлов `page-private-clinics-cs.ts` / `PagePrivateClinicsCsPage.astro` как в ТЗ [?5] (в проекте нишевые страницы называются `niche-*-cs.ts` / `Niche*CsPage.astro`, но имена ТЗ подходят и ничему не мешают).

## 2. Как адаптированы тексты по образцу dental
- Структура и компоненты те же: `page-hero` с bylin'ом и `summary-box`, две кнопки в hero, секции `section` / `section--grey`, `.answer` под H2, `price-why`, `faq-open`, `RelatedPosts`, тёмный `cta-band`.
- Тексты H2, ответы, FAQ и подсказки интерактива — как в ТЗ (слова считаются: ответы под H2 — 46 / 46 / 43, FAQ — 48 / 42 / 42 / 40 / 44 / 43, всё в 40–60).
- Добавлены 4 абзаца под первым ответом («Stránky služeb / Stránky lékařů / FAQ, ceník a objednávání / Mapy»), два списка «hodí se / nehodí se» под ответом «Pro koho…», ссылки в ответе «Jak probíhá spolupráce?» на аудит, консультацию, Start, Full SEO.
- Блок «Kolik to stojí?» — те же четыре карточки с картинками (`FormatCards`), что на других нишах: консультация, SEO start на 3 месяца, Full SEO от 30 000 Kč, карты; ниже «Proč od 30 000 Kč měsíčně?».
- Byline: «Autor: Arsenii Eranosian · Aktualizováno: 22. 12. 2026» + «Publikováno» вставляет layout из `datePublished`.
- Оглавление (якорные ссылки на H2) строится автоматически, как на других нишевых страницах (6 пунктов); `toc-ids.ts` не менялся (он нужен только статьям).
- Ссылка в footer: выпадающий список «SEO pro» → «Medicína: Soukromé kliniky» → «Praha» (на английской, русской и украинской версиях её нет).
- Форма: кнопки «Chci bezplatný audit» / «Domluvit konzultaci» открывают то же модальное окно, что и на dental (проверено: `dialog.open = true`).

## 3. Интерактив — результаты тестов (Playwright, 320 px)
| Проверка | Результат |
|---|---|
| 0 отмечено | «Několik bodů zatím chybí:» + 6 подсказок |
| 2 отмечено | «Několik bodů zatím chybí:» + 4 подсказки |
| 4 отмечено | «Většina bodů je splněna. Tyto zatím chybí:» + 2 подсказки |
| 6 отмечено | «Všech šest bodů je splněno. Zkontrolujte je znovu po každé větší změně webu.», списка нет |
| «Začít znovu» | галочки сняты, результат пуст, фокус на первом чекбоксе |
| Без JS | блок скрыт, виден только noscript-текст |
| 320 px | горизонтальной прокрутки нет |
| Клавиатура | Space ставит галочку, фокус виден |
| Сеть / storage / аналитика | внешних запросов нет, localStorage/sessionStorage = 0; в скрипте нет fetch/XHR/storage/аналитики |
| Структура | fieldset + legend, `aria-live="polite"`, кнопок-CTA внутри блока нет, оценок «dobře/špatně» нет |

## 4. JSON-LD
WebPage, BreadcrumbList, FAQPage (6 вопросов, текст = видимому), Person, WebSite, ProfessionalService, Service (с 4 Offer: 3 000 / 5 000 / 50 000 / от 15 000 Kč), все парсятся, ссылки `@id` разрешаются. Dentist/MedicalBusiness не добавлены (страница про SEO для клиник, автор не клиника; см. отчёт A).

## 5. Расхождения с ТЗ
1. **FAQ «Co zahrnuje bezplatný audit?»** в тексте ТЗ перечисляет функциональность ссылок, скорость и мобильное отображение; на странице `/audit-zdarma/` прямо сказано, что скорость, Core Web Vitals и мобильную версию бесплатный аудит **не проверяет**. Чтобы не противоречить своему сайту, текст приведён к реальному объёму аудита (индексация, дубли, другие технические проблемы; скорость и мобильное отображение, контент, стратегия и анализ конкурентов не входят). 40 слов. Верните вариант из ТЗ, если реальный объём аудита другой.
2. **Заметка «volno»** не показана: в ТЗ она с плейсхолдерами `[дата]` / `[volno/obsazeno]` ([?3], [?6]). Чтобы на живой странице не было квадратных скобок, в `page-private-clinics-cs.ts` есть `CLINICS_CAPACITY = null`; заполните вручную (`{ date: '5. 1. 2027', status: 'volno' }`) — строка «K … obor soukromé kliniky: volno.» появится сразу в двух местах (под «Jak probíhá spolupráce?» и в нижней секции).
3. **Схема процесса:** на dental стоит иллюстрация «niche-dental-spoluprace.webp» со стоматологическим мотивом (в alt: зубная ординация); для универсальных клиник она не подходит, поэтому не использована. Вместо неё layout вставляет две универсальные декоративные иллюстрации (`article` + `audit`). Нужна отдельная картинка — это отдельная задача.
4. **Обложка / OG:** у dental-страницы нет собственных обложки и OG (общий `og-card.png`); у новой тоже, новый файл не создавался, alt не требуется.
5. **Title** без цены, как в [?1]; у остальных нишевых страниц Title содержит «od N Kč/měs». `check-niche-title-price` на новую страницу не распространяется (там список ниш).
6. **Ссылка в footer** выглядит как «Medicína: Soukromé kliniky» → «Praha» (формат существующего меню ниш), а не одной строкой «Soukromé kliniky Praha».
7. **Ссылка на статью о ценах** в блоке «Proč od 15 000 Kč měsíčně?» не добавлена: статьи для клиник нет, статья про цены стоматологии для них не подходит.

## 6. Какие [?] применены
- [?1] Full SEO: «od 30 000 Kč měsíčně» (подтверждено автором 22.12.2026), в Title нет. (На dental-странице Full SEO «od 24 000» — это цена ниши; для клиник стоит общий минимум по ТЗ. Подтвердите.)
- [?2] даты: `PAGE_CLINICS_PUBLISHED` и `PAGE_CLINICS_MODIFIED` = 2026-12-22 (заглушки, в `page-private-clinics-cs.ts`).
- [?3] / [?6] «volno»: см. п. 5.2 (по умолчанию не показывается).
- [?4] «Další články»: 3 карточки из группы «Zubní ordinace» (цены, каналы, веб+карты) и ссылка «Všechny články» → /blog/. Темы стоматологические, для клиник это слабое совпадение; заменить, когда появятся статьи для клиник.
- [?5] имена файлов как в ТЗ.
