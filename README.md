# Лабораторные синтезы — ЛР6

РИП, вариант № 176 «Химики, синтезы» · М. В. Стариков, ИУ5-53Б

Продолжение [ЛР5](https://github.com/MikeStarV/laboratory-synthesis-frontend/tree/lab5-laboratory-syntheses). Каталог и лента получают данные из FastAPI. Вход, черновики, публикация, удаление своих синтезов и лайки работают через API. Стек фронтенда — React, TypeScript, React-Bootstrap, Redux Toolkit, Axios и Vite.

## Запуск

Требуется Node.js 18 или новее. Запускайте команды из корня этого репозитория после переключения на ветку `lab6-laboratory-syntheses`.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 8016
```

Фронтенд откроется на `http://127.0.0.1:8016`. При недоступном API гость может открыть каталог и ленту с локальными данными. Для сборки используется `npm run build`.

Для запуска с сервисом используйте [бэкенд ЛР4](https://github.com/MikeStarV/laboratory_synthesis/tree/lab4). Из корня свежей копии бэкенда:

```sh
cp -n laboratory_syntheses/.env.example laboratory_syntheses/.env
docker compose -f laboratory_syntheses/docker-compose.yml up -d --wait
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r laboratory_syntheses/requirements.txt
alembic -c laboratory_syntheses/alembic.ini upgrade head
python -m laboratory_syntheses.laboratory_syntheses_seed_database
python -m uvicorn laboratory_syntheses.laboratory_syntheses_app:app --host 127.0.0.1 --port 8014
```

Swagger доступен на `http://127.0.0.1:8014/api/docs`. Прокси в [`vite.config.ts`](vite.config.ts) работают в dev и preview:

| Путь | Куда направляется | Переменная |
| --- | --- | --- |
| `/api` | FastAPI, `http://127.0.0.1:8014` | `LAB6_API_TARGET` |
| `/media-store` | Silo (MinIO), `http://127.0.0.1:9000` | `LAB6_MINIO_TARGET` |

## Страницы

| Страница | Маршрут | Действия |
| --- | --- | --- |
| Каталог | `/#/` | Фильтр по максимальной длительности. У автора на своих карточках доступно удаление. |
| Лента | `/#/feed`, `/#/feed/:synthesisId` | Просмотр видео, переход к следующему синтезу, установка и снятие лайка после входа. |
| Добавление | `/#/add` | Сохранение черновика с фото и видео, затем заполнение описания, длительности и температуры и публикация. |
| Вход | `/#/auth` | Вход или регистрация по имени и паролю. После входа в меню появляется «Выход». |
| Настройки | `/#/settings` | Нажмите шестерёнку в правом верхнем углу, затем откройте «Регистрация». |

## Дизайн

- Мобильная колонка до **390 × 844 px**, шрифт Arial, четыре пункта нижнего меню высотой **54 px** каждый.
- Палитра: `#ff5e22` — акцент, `#030303` — фон приложения, `#c2c2c2` — вторичный текст, `#ffffff35` — границы.
- Лента сохраняет видео на весь экран через `object-fit: cover` и градиент за описанием. Каталог сохраняет две колонки карточек.
- На экране добавления видны выбранные медиа и поля черновика. Для сетевых операций в интерфейсе есть индикаторы загрузки и сообщения об ошибке.

В режиме API изображения и видео загружаются из MinIO через `/media-store`. В [`public/media/`](public/media) находятся файлы для автономного просмотра и медиа по умолчанию.

## Архитектура

| Часть | Где | Ответственность |
| --- | --- | --- |
| Приложение | [`src/main.tsx`](src/main.tsx), [`src/App.tsx`](src/App.tsx) | Точка входа, Redux Provider, маршруты и мобильная оболочка. |
| Страницы | [`src/pages/`](src/pages) | Каталог, лента, добавление, вход и регистрация. |
| Компоненты | [`src/components/`](src/components) | Карточки, фильтр, навигация и состояние запроса. |
| Состояние | [`src/store/`](src/store) | Пользователь, фильтр, запросы каталога, ленты и черновика, состояния `idle`, `loading`, `success`, `error`. |
| API | [`src/api/`](src/api) | Вызовы сессии, преобразование ответов и сгенерированный Axios-клиент. |
| Локальные данные | [`src/modules/`](src/modules) | Данные гостевого режима при недоступном сервисе и выбор медиа по умолчанию. |

После F5 Redux снова показывает состояние гостя. Сессионная cookie `session_id` с флагом `HttpOnly` остаётся в браузере до выхода или истечения сессии.

## Генерация Axios-клиента

```sh
npm run generate:api
```

Команда читает OpenAPI с `http://127.0.0.1:8014/api/openapi.json`. Другой адрес можно задать через `LAB6_SWAGGER`. [`LaboratorySynthesesService`](src/api/generated/services/LaboratorySynthesesService.ts) уже входит в репозиторий. Redux thunk в [`synthesesSlice.ts`](src/store/synthesesSlice.ts) вызывает его методы для каталога, ленты, черновиков, публикации, удаления и лайков.
