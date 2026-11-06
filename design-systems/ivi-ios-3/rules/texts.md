---
tags: [texts, pages, components]
description: rules for ivi: tone of voice for a streaming service, the letter yo, non-breaking spaces, numbers, prices, durations, dates"
---
## Tone Of Voice

ivi is a cinema and series service, so the copy is warm and plain-spoken, never bureaucratic:

- Address the viewer with «вы», lowercase, and only when necessary — most interface text needs no
  pronoun at all.
- Buttons name the action from the viewer's side: «Смотреть», «Продолжить», «Оформить подписку»,
  «Скачать». Not «Осуществить просмотр», not «ОК» where a verb fits.
- Do not shout. No ALL CAPS for emphasis and no exclamation marks in interface text; a badge like
  «Новинка» or «Эксклюзив» is enough.
- Empty and error states say what happened and what to do next, in one short sentence:
  «Пока ничего не скачано. Фильмы и сериалы можно смотреть без интернета» rather than
  «Список пуст».
- Most screens have no sentence of explanation at all. A button label and a metadata line are
  enough. A second sentence is only for an empty state or the line under a subscription button.

## Typesetting

- **The letter Ё** is always written: «ещё», «всё», «идёт».
- **Non-breaking space** before a dangling one- or two-letter preposition or conjunction, and
  between a number and its unit: «в 21:00», «2 сезона», «от 199 ₽».
- **Numbers**: grouped in threes from the right with a non-breaking space — `1 000`, `1 000 000`.
- **Decimals**: a comma, one digit by default, two only when precision matters — `1,5`, `8,7`.
- **Abbreviations**: no period after `тыс`, `млн`, `млрд`.
- **Contested spellings**: `смс` (not `SMS` / `СМС`).
- **Dashes**: an em dash «—» for a break in a sentence, a hyphen for compounds. Not a hyphen used as
  a dash.
- **Quotation marks**: «ёлочки» in Russian text; “lapki” only inside a quotation.

## Domain Formats

- **Time**: `09:52`, 24-hour, always two digits.
- **Duration**: `5 мин`, `1 ч 47 мин`, `1,5 ч`. Not `1:47` for a film's length.
- **Dates**: `12 марта`, the month in words and lowercase; add the year only when it is not the
  current one: `12 марта 2024`. In a compact slot, `12.03.2024`.
- **Release year** next to a title: `Дюна (2021)` or `2021` as metadata, never `год 2021`.
- **Price**: the amount, a non-breaking space, then `₽` — `599 ₽`. A recurring price says the
  period: `599 ₽ в месяц` or `599 ₽/мес` in a tight slot. A crossed-out old price keeps the same
  format.
- **Age rating**: `18+`, `16+`, no space.
- **Rating**: one decimal with a comma — `8,7`. The maximum is not repeated («8,7», not «8,7 из 10»)
  unless the layout needs it.
- **Seasons and episodes**: «2 сезона», «12 серий», «Сезон 2, серия 5». Mind the Russian plural
  forms: 1 серия, 2 серии, 5 серий.
- **Phone numbers**: no parentheses, hyphens inside the number — `+7 995 507-44-32`.

## Demo Content In Previews And Defaults

Demo text should look like real ivi content — real film and series titles, plausible durations and
ratings, Russian genre names. Avoid `Lorem ipsum`, `Заголовок`, `Text 1` / `Text 2`: placeholder
strings make a component look broken in the catalog, and they get copied into generated screens.
