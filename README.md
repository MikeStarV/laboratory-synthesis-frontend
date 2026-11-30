# РИП. Лабораторная работа № 7

**Лабораторные синтезы** · М. В. Стариков · ИУ5-53Б · вариант 19.

## GitHub Pages и PWA

Откройте [Лабораторные синтезы на GitHub Pages](https://mikestarv.github.io/laboratory-synthesis-frontend/). В **Settings → Pages → Source** используется GitHub Actions. Workflow `lab7-pages.yml` собирает и публикует PWA при обновлении ветки `lab7-laboratory-syntheses`.

```powershell
npm ci
npm run build:pages
```

В этой сборке каталог и лента читают данные из `src/modules/mock.ts`. HashRouter поддерживает переходы по карточкам на статическом хостинге. `app.webmanifest` задаёт название, иконки и запуск отдельным окном. Service worker сохраняет оболочку и изображения каталога для запуска без сети. Видео загружаются по сети.

На Android откройте опубликованный адрес в Chrome и выберите «Установить приложение» в меню. На iPhone откройте адрес в Safari и выберите «Поделиться → На экран “Домой”».

## Бэкенд по HTTPS на телефоне

Требуются Node.js, PowerShell 7 и [бэкенд ЛР4](https://github.com/MikeStarV/laboratory_synthesis/tree/lab4). Подготовьте PostgreSQL, Redis и MinIO, выполните миграции и загрузите демонстрационные данные по [инструкции ЛР4](https://github.com/MikeStarV/laboratory_synthesis/blob/lab4/LAB4_DEMO.md). В последней команде используйте порт 8014. Запустите из корня бэкенда.

```powershell
$env:SESSION_COOKIE_SECURE = 'true'
.\.venv\Scripts\python.exe -m uvicorn laboratory_syntheses.laboratory_syntheses_app:app --host 127.0.0.1 --port 8014
```

Если FastAPI уже работает на порту 8000, перед командой `npm run serve:lan` в терминале фронтенда задайте `$env:LAB6_API_TARGET = 'http://127.0.0.1:8000'`. Для первого входа зарегистрируйте пользователя через «Настройки → Регистрация».

Подключите ноутбук и телефон к одной сети Wi-Fi. Возьмите IPv4 Wi-Fi ноутбука из `ipconfig`. Пример для `192.168.0.27`.

```powershell
npm ci
npm run build
./scripts/new-lan-certificate.ps1 -LanAddress 192.168.0.27
$env:LAB7_TLS_DIR = (Resolve-Path .tls).Path
npm run serve:lan
```

Установите **только** публичный сертификат `.tls/lab7-ca.cer` как доверенный CA на телефоне. На iPhone дополнительно включите полное доверие к этому сертификату в «Настройки → Основные → Об этом устройстве → Доверие сертификатам». Откройте `https://192.168.0.27:8443` на телефоне. Если Windows запрашивает сетевой доступ, разрешите его для частной сети. При смене IP переименуйте папку `.tls`, создайте новый сертификат и установите новый CA на телефон.

Vite принимает HTTPS на порту 8443. Он отправляет запросы `/api` на FastAPI (`127.0.0.1:8014`) и `/media-store` на MinIO (`127.0.0.1:9000`). Браузер получает HTML, медиа и ответы API с одного HTTPS-адреса. Адреса сервисов задаются через `LAB6_API_TARGET` и `LAB6_MINIO_TARGET`.

## Порядок показа

| Кадры | Что показать |
| --- | --- |
| 1–2 | Открыть опубликованные GitHub Pages на телефоне и добавить PWA на экран «Домой». |
| 3–6 | Открыть PWA, применить фильтр 45 мин, нажать «Подробнее» у карточки и вернуться в каталог. Должны сохраниться 45 мин и 3 карточки. |
| 7 | Открыть адаптивный режим браузера и сравнить ширины 390, 768 и 1200 px. |
| 8–12 | Открыть HTTPS-адрес ноутбука на телефоне. Показать вход, затем каталог, ленту и добавление. Каталог передаёт лимит в FastAPI и отображает список из ответа. |
| 13–14 | Показать команды генерации сертификата, конфигурацию HTTPS в `vite.config.mjs` и действительный сертификат в браузере. |
| 15–17 | Показать `.phone-frame`, правила `.synthesis-grid` в `src/lab7.css` и размеры изображений в `src/index.css`. |

## Что объяснить на защите

| Понятие | Как работает в проекте |
| --- | --- |
| Flux | Данные движутся в одном направлении. Интерфейс отправляет действие и читает обновлённое состояние. |
| Redux | Store хранит фильтр. `dispatch` отправляет action, reducer обновляет состояние. При возврате из ленты каталог читает тот же фильтр из store. |
| PWA | Браузер устанавливает веб-приложение по manifest. Service worker обслуживает кэш оболочки. |
| GitHub Pages | Публикует статическую сборку. Vite формирует относительные пути для подпапки репозитория. |
| Адаптивность | CSS Grid задаёт 1 колонку до 360 px, 2 от 360 px, 3 от 640 px и 4 от 960 px. Изображения сохраняют пропорции 4:3. |

| Action и reducer | Action описывает событие, например ввод значения фильтра. Reducer принимает текущее состояние и action и определяет следующее состояние. Компонент читает его через selector. |
| Нативное приложение | Собирается под API целевой платформы. Примеры платформенных стеков — Swift для iOS и Kotlin для Android. |
| Tauri | Упаковывает веб-интерфейс в устанавливаемое приложение, отображает его в системном WebView и даёт доступ к платформенным функциям через код на Rust. PWA запускает браузерный движок и устанавливается с сайта. |

## Диаграмма развёртывания

```mermaid
flowchart TB
  subgraph PHONE["Телефон"]
    PWA["Установленная PWA: React, Redux, mock-данные, service worker и Cache Storage"]
    WEB["Браузер: React, Redux, клиент REST API"]
  end
  subgraph GITHUB["GitHub"]
    ACTIONS["GitHub Actions: сборка Vite в режиме pages"]
    PAGES["GitHub Pages: статический сервер, HTML, JS, CSS, manifest, service worker и медиа"]
  end
  subgraph LAPTOP["Ноутбук в локальной сети"]
    PROXY["Node.js / Vite: HTTPS, статическая сборка LAN, reverse proxy"]
    API["FastAPI / Uvicorn: каталог, лента, черновики и аутентификация"]
    subgraph DOCKER["Docker Compose"]
      DB["PostgreSQL: пользователи, синтезы и лайки"]
      REDIS["Redis: сессии"]
      MINIO["MinIO: изображения и видео"]
      ADMINER["Adminer: интерфейс администрирования БД"]
    end
  end
  ACTIONS -->|"HTTPS · артефакт Pages"| PAGES
  PWA -->|"HTTPS · статические файлы"| PAGES
  WEB -->|"HTTPS :8443 · статика, /api и /media-store"| PROXY
  PROXY -->|"HTTP :8014 · REST /api, JSON, multipart и cookie"| API
  PROXY -->|"HTTP :9000 · GET медиа"| MINIO
  API -->|"PostgreSQL/TCP :5433 · SQL"| DB
  API -->|"RESP/TCP :6380 · session_id"| REDIS
  API -->|"HTTP :9000 · S3 API"| MINIO
  ADMINER -->|"PostgreSQL/TCP :5432 · SQL"| DB
```

| Действие во фронтенде | REST API через HTTPS-прокси |
| --- | --- |
| Вход | `POST /api/laboratory_synthesis_users/login`. Сервер возвращает `Set-Cookie: session_id`. |
| Фильтрация каталога | `GET /api/laboratory_syntheses?laboratory_synthesis_max_duration=45` |
| Лента и «Подробнее» | `GET /api/laboratory_syntheses/feed` и `GET /api/laboratory_syntheses/feed/{id}` |
| Добавление | `GET /api/laboratory_syntheses/draft`, `POST /api/laboratory_syntheses` и `PUT /api/laboratory_syntheses/draft/publication` |
