# Отчёт: подборщик «Který kanál se hodí pro vaši ordinaci?» (19.12.2026)

Страница: `/blog/jak-ziskat-pacienty-pro-zubni-ordinaci/`. Не запушено и не закоммичено (по ТЗ).

## Что изменено
| Файл | Что |
|---|---|
| `src/components/ChannelPicker.astro` (новый) | разметка, данные scoring, inline-скрипт (vanilla, без сети/storage/analytics), noscript |
| `src/views/PostDentalChannelsCsPage.astro` | импорт компонента + секция `#vyber-kanalu` между «Jak vybrat kanál…» (`#vyber`) и «Jak začít…» (`#start`) |
| `src/data/toc-ids.ts` (стр. 22) | в список id оглавления добавлен `vyber-kanalu` (иначе сборка падает: новый H2 попадает в оглавление статьи) |
| `src/styles/global.css` (конец файла) | блок `.channel-picker*` (свои классы; общие стили не менялись) |

## Расхождения с ТЗ
1. **Нет H2 для «Sociální sítě» и «Spolupráce s jinými ordinacemi».** «Sítě» живут в общем H2 «Jak je to s placenou reklamou a sociálními sítěmi?» → якорь `#reklama`. Для «Spolupráce» отдельной секции нет → карточка ведёт на таблицу `#kanaly` (там есть её строка). Новые H2 не создавал (граница «не трогать структуру»).
2. «Mapy, profily a katalogy» → `#mapy` (каталоги описаны в отдельной секции `#katalogy`, но канал в ТЗ один).
3. Существующие id секций в коде были, создавать не пришлось.
4. Новый H2 автоматически попал в оглавление статьи (механизм сайта) — это побочный эффект, который пришлось зафиксировать в `toc-ids.ts`.
5. Поведение: повторный клик по выбранному ответу снимает его; смена раннего ответа сохраняет поздние и пересчитывает результат. Кнопка «Začít znovu» появляется после первого ответа.

## Тесты scoring (проверено в браузере, 320 px)
| Ввод (Q1/Q2/Q3) | Баллы (лидеры) | Топ-2 |
|---|---|---|
| Nová / Minimum / Rychle | Mapy 6, Reklama 5, Doporučení 2, Web 2 | Mapy, Reklama |
| Máme pacienty / Pravidelně / Počkat | Web 7, Doporučení 4, Mapy 2 | Web, Doporučení |
| Plný provoz / Minimum / Rychle | Reklama 4, Mapy 3, Spolupráce 2, Sítě 2, Doporučení 2 | Reklama, Mapy |
| Nová / Pravidelně / Počkat | Web 8, Mapy 3 | Web, Mapy |
| Máme pacienty / Občas / Rychle | Doporučení 3, Mapy 4, Web 3 → Mapy 4 | Mapy, Web (ничья Web/Doporučení 3 → Web выше по приоритету) |
| Plný provoz / Pravidelně / Počkat | Web 7, Spolupráce 4, Sítě 4 | Web, Spolupráce (ничья со Sítě → Spolupráce выше) |

Порядок двух карточек — по убыванию балла, при равенстве по приоритету из ТЗ.

## Чеклист
- [x] Блок между «Jak vybrat kanál» и «Jak začít»
- [x] 3 вопроса последовательно, прежние ответы остаются видны
- [x] Scoring (6 комбинаций, см. выше)
- [x] Карточки → якоря (с учётом расхождения 1)
- [x] Кнопки: `/audit-zdarma/`, `/seo-pro-zubni-ordinace-praha/` (показаны всегда)
- [x] «Začít znovu» → Q1, ответы сброшены
- [x] Noscript-фоллбэк виден, сам блок без JS скрыт
- [x] 320 px: горизонтального скролла нет
- [x] `npm run build` со всеми check-скриптами — EXIT 0
- [x] Запросов во внешнюю сеть нет, storage/analytics не используются
- [x] Запрещённых слов («zaručíme», «nejlepší», «doporučujeme», «doporučíme») нет
