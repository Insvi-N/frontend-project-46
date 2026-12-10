# Вычислитель отличий (JS)

[![hexlet-check](https://github.com/Insvi-N/frontend-project-46/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Insvi-N/frontend-project-46/actions)

[![CI](https://github.com/Insvi-N/frontend-project-46/actions/workflows/ci.yml/badge.svg)](https://github.com/Insvi-N/frontend-project-46/actions/workflows/ci.yml)

Узнаете, как создавать cli приложения, парсить и форматировать данные в json, yaml. Научитесь проектировать архитектуру приложений. А также писать unit-тесты.

Учебный проект Хекслета: https://ru.hexlet.io/programs/frontend
Как это должно работать: https://asciinema.org/a/Pe6QypnLEmFWssNAjCOJN1iii

## Стек

- JavaScript

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

Требуется [Node.js](https://nodejs.org/) версии 22 (LTS) или новее, а также `git` и `make`.

```bash
git clone https://github.com/Insvi-N/frontend-project-46.git
cd frontend-project-46
make install
npm link
```

- `make install` устанавливает зависимости проекта.
- `npm link` подключает утилиту локально, после этого команда `gendiff` доступна из любой папки. Публикации пакета в npm не происходит.

Проверить, что всё работает:

```bash
gendiff -h
```

## Использование

<!-- Добавьте примеры запуска и запись asciinema — именно это смотрит работодатель -->
Плоские JSON
[![asciicast](https://asciinema.org/a/jybh2SUQ7wECKws7.svg)](https://asciinema.org/a/jybh2SUQ7wECKws7)
YAML
[![asciicast](https://asciinema.org/a/BToJAIGf53vow63Q.svg)](https://asciinema.org/a/BToJAIGf53vow63Q)
Вложенные структуры (stylish)
[![asciicast](https://asciinema.org/a/PDep5PbTMRW0BbOP.svg)](https://asciinema.org/a/PDep5PbTMRW0BbOP)
Формат plain
[![asciicast](https://asciinema.org/a/erItQmTTLZCje1K6.svg)](https://asciinema.org/a/erItQmTTLZCje1K6)
Формат json
[![asciicast](https://asciinema.org/a/LPHlmkBqS7eG2gyL.svg)](https://asciinema.org/a/LPHlmkBqS7eG2gyL)


<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
