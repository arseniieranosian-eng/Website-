# Отчёт (A): снятие запрета на типы JSON-LD, глобально (ТЗ 22.12.2026)

Статус: сделано, `npm run build` — EXIT 0. **Не закоммичено и не запушено** (по ТЗ). Файл `dist.zip` приложен.

## 1. Что сделано

**Новый общий модуль `src/lib/schema-service.ts`** (данные автора не дублируются по страницам):
- `professionalServiceNode()` — один узел `ProfessionalService` (`@id /#professional-service`): name «Arsenii Eranosian · SEO», description (на языке страницы), url, logo, телефон и e-mail автора, адрес **только Praha / CZ** (улица в разметку не попадает: по правилу сайта она есть только в политике конфиденциальности), areaServed Czech Republic, founder → Person.
- `enrichGraph()` вызывается в `src/layouts/Base.astro` один раз для готового графа страницы: добавляет `ProfessionalService`, а там, где на странице есть цены, добавляет `Offer` к `Service` (если у страницы нет своего `Service` — создаёт его: name = видимый H1, description = meta description, provider = ProfessionalService).
- **Принцип «данные = видимый текст»:** `Offer` создаётся, только если его цена найдена в отрисованном тексте страницы (`3 000 Kč`, `5 000 Kč`, `50 000 Kč`, `1 800 Kč/мес`, а «Full SEO от N Kč в месяц» читается из текста страницы: 15 000 / 18 000 / 20 000 / 24 000 / 30 000 по нишам). Валюта CZK, евро в скобках в разметку не попадает.
- `Base.astro`: из списка отбрасываемых типов убран `VideoObject` (остаётся только `Quotation`, он не был в списке снятия).

**Где появились типы:** главные страницы всех 4 языков, «Обо мне», «Контакты», консультация, Start, Full SEO, карты и **все нишевые страницы** (cs/ru/en). Блог и кейсы не менялись (по ТЗ: BlogPosting остаётся; Service/Offer там нет, потому что на этих страницах услуги с ценой не описаны).

**Существующая разметка не тронута:** у страниц консультации, Start, Full SEO, карт уже была богатая разметка `Offer` (priceSpecification, eligibleDuration, OfferCatalog и т. д.), она сохранена; `provider` остаётся Person (на это завязаны старые проверки). Новые `Offer` добавляются только там, где у `Service` их не было (нишевые страницы, главные).

## 2. Таблица «URL | было | добавлено»

Собрана по сборке до и после (все типы, включая вложенные; 56 страниц изменено, 120 без изменений, в т. ч. все статьи блога и кейсы). Страница новой ниши «Soukromé kliniky» в таблицу не входит (её не было).

| URL | было (типы) | добавлено |
|---|---|---|
| `/audit-zdarma/` | WebPage, Service, Offer, QuantitativeValue, HowTo, FAQPage | VideoObject |
| `/en/3-month-start/` | Service, FAQPage | Offer, ProfessionalService |
| `/en/about/` | ProfilePage | ProfessionalService |
| `/en/consulting/` | WebPage, Service, AdministrativeArea, BusinessAudience, ServiceChannel, Offer, UnitPriceSpecification, QuantitativeValue, OfferCatalog, FAQPage | ProfessionalService |
| `/en/contact/` | — | ProfessionalService |
| `/en/full-seo/` | Service, AdministrativeArea, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/en/` | WebPage, FAQPage | ProfessionalService |
| `/en/maps/` | Service, FAQPage | ProfessionalService |
| `/en/seo-for-accounting-firms-prague/` | WebPage, FAQPage | ProfessionalService, Service, Offer, UnitPriceSpecification |
| `/en/seo-for-translation-agencies-prague/` | WebPage, FAQPage | ProfessionalService, Service, Offer, UnitPriceSpecification |
| `/full-seo/` | HowTo, WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, UnitPriceSpecification, OfferCatalog, FAQPage | ProfessionalService |
| `/` | WebPage, FAQPage | ProfessionalService, Service, Offer, UnitPriceSpecification |
| `/kontakt/` | — | ProfessionalService |
| `/konzultace/` | WebPage, Service, AdministrativeArea, BusinessAudience, ServiceChannel, Offer, UnitPriceSpecification, QuantitativeValue, OfferCatalog, HowTo, FAQPage | ProfessionalService |
| `/lokalni-seo-mapy/` | HowTo, WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, UnitPriceSpecification, OfferCatalog, FAQPage | ProfessionalService |
| `/o-mne/` | ProfilePage, FAQPage | ProfessionalService |
| `/ru/besplatnyj-audit/` | WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, OfferCatalog, HowTo, FAQPage | VideoObject |
| `/ru/full-seo/` | WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, UnitPriceSpecification, OfferCatalog, HowTo, FAQPage | ProfessionalService |
| `/ru/` | WebPage | ProfessionalService, Service, Offer, UnitPriceSpecification |
| `/ru/karty/` | WebPage, Service, AdministrativeArea, BusinessAudience, ServiceChannel, Offer, UnitPriceSpecification, QuantitativeValue, OfferCatalog, HowTo, FAQPage | ProfessionalService |
| `/ru/konsultacii/` | WebPage, Service, AdministrativeArea, BusinessAudience, ServiceChannel, Offer, QuantitativeValue, HowTo, FAQPage | ProfessionalService |
| `/ru/kontakty/` | — | ProfessionalService |
| `/ru/obo-mne/` | ProfilePage | ProfessionalService |
| `/ru/seo-dlya-agentstv-nedvizhimosti-praga/` | WebPage, Service, HowTo, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-buhgalterskih-kompanij-praga/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-finansovyh-konsultantov-chehiya/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-kompyuternyh-klubov-praga/` | WebPage, Service, City, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-magazinov-elektroniki-praga/` | WebPage, Service, City, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-onlajn-fitnesa-i-wellness-praga/` | WebPage, Service, City, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-perevodcheskih-agentstv-brno/` | WebPage, Service, City, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-perevodcheskih-agentstv-pardubice/` | WebPage, Service, City, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-perevodcheskih-agentstv-praga/` | WebPage, Service, City, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/seo-dlya-stomatologij-praga/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/ru/start-3-mesyaca/` | WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, OfferCatalog, HowTo, FAQPage | ProfessionalService |
| `/seo-pro-obchody-s-elektronikou/` | WebPage, Service, City, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-pocitacove-herny-praha/` | WebPage, Service, City, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-prekladatelske-agentury-brno/` | WebPage, Service, HowTo, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-prekladatelske-agentury-pardubice/` | WebPage, Service, HowTo, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-prekladatelske-agentury-praha/` | WebPage, Service, HowTo, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-realitni-kancelare-brno/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-realitni-kancelare-praha/` | WebPage, Service, HowTo, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-strojirenske-firmy/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-tiskarny-a-polygrafii/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-ucetni-kancelare-brno/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-ucetni-kancelare-praha/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-zubni-ordinace-brno/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/seo-pro-zubni-ordinace-praha/` | WebPage, Service, FAQPage | Offer, UnitPriceSpecification, ProfessionalService |
| `/start-3-mesice/` | HowTo, WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, OfferCatalog, FAQPage | ProfessionalService |
| `/uk/bezkoshtovnyi-audyt/` | WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, OfferCatalog, HowTo, FAQPage | VideoObject |
| `/uk/full-seo/` | WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, UnitPriceSpecification, OfferCatalog, HowTo, FAQPage | ProfessionalService |
| `/uk/` | WebPage | ProfessionalService, Service, Offer, UnitPriceSpecification |
| `/uk/konsultatsii/` | WebPage, Service, AdministrativeArea, BusinessAudience, ServiceChannel, Offer, QuantitativeValue, HowTo, FAQPage | ProfessionalService |
| `/uk/kontakty/` | — | ProfessionalService |
| `/uk/mapy/` | WebPage, Service, AdministrativeArea, BusinessAudience, ServiceChannel, Offer, UnitPriceSpecification, QuantitativeValue, OfferCatalog, HowTo, FAQPage | ProfessionalService |
| `/uk/pro-mene/` | ProfilePage | ProfessionalService |
| `/uk/start-3-misiatsi/` | WebPage, Service, AdministrativeArea, BusinessAudience, Offer, QuantitativeValue, OfferCatalog, HowTo, FAQPage | ProfessionalService |

## 3. Типы из ТЗ, которые я сознательно НЕ добавил (и почему)

- **Dentist, MedicalBusiness, AccountingService, HealthClub:** эти типы описывают саму стоматологию, клинику, бухгалтерию или фитнес-клуб. Автор — SEO-специалист, не стоматолог и не бухгалтер; разметка выдавала бы его за такой бизнес, то есть противоречила бы содержимому страницы (правило ТЗ: «только если содержимое соответствует»). Ниша передана через `Service.audience` / `serviceType` (уже было) и `ProfessionalService`.
- **LocalBusiness:** выбран более точный подтип `ProfessionalService` (ТЗ допускает «или»).
- **Review / AggregateRating / Product:** на страницах нет видимых рейтингов и публичных отзывов с оценками, выдумывать нельзя; проверка запрещает их появление.
- **HowTo:** ограничение снято, но новых HowTo не добавлял (на страницах из списка они уже есть там, где есть пошаговая инструкция). Кандидаты на потом: блоговые статьи с пошаговым разделом.
- **Страницы из аудита без изменений:** `audit` (уже Service + Offer + HowTo), geo, FAQ, кейсы, блог — разметка соответствует содержимому, добавлять нечего. EN-главная: в ней нет цен, поэтому только `ProfessionalService` без `Service`/`Offer`.

## 4. Что изменилось сверх ТЗ
- На 3 страницах аудита (`/audit-zdarma/`, `/ru/besplatnyj-audit/`, `/uk/bezkoshtovnyi-audyt/`) появился `VideoObject` (ограничение снято; видео образца на странице есть, в разметке name, thumbnail, uploadDate, duration, contentUrl; видео YouTube-примеров по-прежнему не размечается).

## 5. Проверка валидности
- Rich Results Test и validator.schema.org из песочницы недоступны (внешняя сеть закрыта), **вручную не гонялись**. Вместо них:
  - все 178 блоков JSON-LD парсятся (`check-jsonld-types.mjs`);
  - во всех 177 страницах каждая ссылка `{"@id": …}` разрешается внутри графа (0 неразрешённых);
  - новый чек `scripts/check-jsonld-offers.mjs` (в цепочке сборки): каждый `Offer` имеет цену в CZK, и эта цена видна на странице; у `ProfessionalService` телефон/e-mail совпадают с видимыми, адрес только Praha; рейтингов и отзывов нет (245 Offer и 54 ProfessionalService прошли).
- Прогоните, пожалуйста, `/`, `/seo-pro-zubni-ordinace-praha/`, `/konzultace/` через validator.schema.org вручную.

## 6. Проверочные скрипты (расхождения)
Старые проверки запрещали эти типы, поэтому ослаблены (только запреты, сами проверки данных остались): `check-jsonld-types.mjs` (теперь запрещены только Quotation, AggregateRating, Review), `check-niche-*.mjs` (21 файл: убрано «no offers» и запрет Offer/LocalBusiness/Dentist), `check-start-en`, `check-fullseo-en`, `check-niche-accounting-en`, `check-niche-translation-en`, `check-niche-dental-brno-cs`, `check-niche-dental-ru`, `check-niche-prices`, `check-niche-title-price`, `check-format-cards`, `check-home-cs`, `check-order-block-cs`, `check-audit-cs`, `check-audit-ru`.
