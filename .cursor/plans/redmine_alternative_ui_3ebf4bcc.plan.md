---
name: Redmine Alternative UI
overview: 'Разработать альтернативный UI для Redmine с использованием Vue 3 + Vuetify 4 на JavaScript. Модульная архитектура (Auth, Project, Settings, Issue, User). На первом этапе: список задач, канбан, детальная карточка, один демо-проект с задачами.'
todos:
  - id: cleanup-demo
    content: Удалить демо-файлы (HelloWorld.vue, pages/index.vue, assets/logo.svg, README.md-файлы скаффолда)
    status: pending
  - id: migrate-to-js
    content: Удалить TypeScript-зависимости, перевести конфиги и существующие файлы на JS
    status: pending
  - id: vite-config
    content: Создать vite.config.js с proxy /redmine -> VITE_REDMINE_URL
    status: pending
  - id: install-axios
    content: Установить axios
    status: pending
  - id: core-files
    content: Создать src/api.js, src/AppService.js, src/router.js, обновить App.vue и main.js
    status: completed
  - id: module-settings
    content: Реализовать модуль Settings (SettingsPage, routes, SettingsService.js)
    status: pending
  - id: module-auth
    content: Реализовать модуль Auth (LoginPage, routes, AuthService.js)
    status: pending
  - id: module-issue
    content: Реализовать модуль Issue (IssueService.js, IssueListPage, IssueDetailPage, IssueKanbanPage, routes, components)
    status: pending
  - id: module-project
    content: Реализовать модуль Project (ProjectService.js, ProjectListPage, ProjectDetailPage, routes, components)
    status: pending
  - id: module-user
    content: Реализовать модуль User (UserService.js, routes, components)
    status: pending
  - id: layout
    content: Настроить App.vue с AppBar, боковой навигацией и маршрутами всех модулей
    status: pending
isProject: false
---

# Redmine Alternative UI — План разработки

## Стек и архитектура

- Vue 3 (Composition API) + **JavaScript** (без TypeScript)
- Vuetify 4 (уже установлен)
- Vue Router 4 (уже настроен)
- Composables вместо Pinia для управления состоянием
- Vite proxy для обхода CORS в dev-режиме (`vite.config.js`)
- API key и домен хранятся в `localStorage`, вводятся на странице Settings

## Очистка демо-данных

Текущий скаффолд содержит демо-файлы, которые необходимо удалить:

- `src/components/HelloWorld.vue`
- `src/pages/index.vue`
- `src/assets/logo.svg`
- `src/components/README.md`, `src/plugins/README.md`, `src/styles/README.md`

## Миграция с TypeScript на JavaScript

- Удалить `typescript`, `vue-tsc`, `@vue/tsconfig`, `@tsconfig/node22` из devDependencies
- Удалить `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `env.d.ts`
- Переписать `src/main.ts` → `src/main.js`, `src/plugins/*.ts` → `.js`, `src/router/index.ts` → `.js`
- Обновить скрипт `build` в `package.json` (убрать `type-check`)
- Обновить `eslint.config.js` — убрать TS-конфиг

## Структура файлов

```
src/
  assets/
  components/          # общие компоненты (AppBar, AppSidebar, ConfirmDialog, ...)
  modules/
    Auth/
      pages/
        LoginPage.vue
      routes/
        index.js
      AuthService.js   # POST /users/current.json (проверка API-key)
    Issue/
      components/
        IssueTable.vue      # v-data-table-server с серверной пагинацией
        IssueFilters.vue    # фильтры: статус, трекер, приоритет, исполнитель
        IssueForm.vue       # v-dialog форма создания/редактирования
        KanbanBoard.vue     # канбан-доска (колонки по статусам)
        KanbanCard.vue      # карточка issue на канбане
      pages/
        IssueListPage.vue   # → /issues
        IssueDetailPage.vue # → /issues/:id
        IssueKanbanPage.vue # → /issues/kanban
      routes/
        index.js            # /issues/kanban объявлен раньше /issues/:id
      IssueService.js       # CRUD /issues.json + справочники
    Project/
      components/
        ProjectCard.vue
      pages/
        ProjectListPage.vue    # список всех проектов → /projects
        ProjectDetailPage.vue  # список issues проекта → /projects/:id (использует IssueTable с project_id)
      routes/
        index.js
      ProjectService.js  # GET /projects.json, GET /projects/:id.json
    Settings/
      pages/
        SettingsPage.vue
      routes/
        index.js
      SettingsService.js  # хранение domain/api-key в localStorage
    User/
      components/
        UserAvatar.vue
      routes/
        index.js
      UserService.js       # GET /users.json, GET /users/:id.json
  pages/
    HomePage.vue           # редирект на /projects
    NotFoundPage.vue       # 404
  plugins/
    vuetify.js
    index.js
  AppService.js            # общие утилиты: обработка ошибок, уведомления
  api.js                   # axios instance + interceptor X-Redmine-API-Key
  router.js                # импортирует routes из всех модулей + guard
  App.vue
  main.js
vite.config.js             # proxy /redmine -> VITE_REDMINE_URL
```

## Маршруты

- `/login` — страница входа (guard: если не настроен api-key)
- `/settings` — настройки (домен, api-key)
- `/projects` — список всех проектов → `ProjectListPage.vue`
- `/projects/:id` — список issues конкретного проекта → `ProjectDetailPage.vue` (использует `IssueTable` с фильтром `project_id`)
- `/issues` — список всех issues (все проекты) → `IssueListPage.vue`
- `/issues/kanban` — канбан всех issues → `IssueKanbanPage.vue`
- `/issues/:id` — детальная карточка issue → `IssueDetailPage.vue`
- `/:pathMatch(.*)` — 404

Роуты каждого модуля определяются в `modules/<Name>/routes/index.js` и импортируются в `src/router.js`.

> Важно: в модуле Issue маршрут `/issues/kanban` должен быть объявлен **раньше** `/issues/:id`, чтобы строка `kanban` не интерпретировалась как id.

## API-интеграция

`src/api.js` — единственный axios instance. Базовый URL `/redmine` (через Vite proxy). Interceptor читает api-key из `SettingsService` и выставляет заголовок `X-Redmine-API-Key`.

Используемые эндпоинты:

- `GET /issues.json` — список issues (`offset`, `limit`, `status_id`, `tracker_id`, `assigned_to_id`, `project_id`, `sort`)
- `GET /issues/:id.json?include=journals,attachments` — детальный issue
- `POST /issues.json` — создание issue
- `PUT /issues/:id.json` — обновление issue
- `DELETE /issues/:id.json` — удаление issue
- `GET /issue_statuses.json` — статусы
- `GET /trackers.json` — трекеры
- `GET /enumerations/issue_priorities.json` — приоритеты
- `GET /projects.json` — список проектов
- `GET /projects/:id.json` — один проект
- `GET /users.json` — пользователи (для фильтра исполнителя)

## Ключевые компоненты первого этапа

`**IssueService.js**` — все запросы к issues API + кэш справочников (статусы, трекеры, приоритеты)  
`**IssueTable.vue**` — `v-data-table-server` с серверной пагинацией и `IssueFilters`  
`**KanbanBoard.vue**` — колонки по статусам, карточки `KanbanCard.vue`, перетаскивание через `PUT /issues/:id.json`  
`**IssueForm.vue**` — `v-dialog` с полями: subject, description, status, tracker, priority, assigned_to  
`**SettingsService.js**` — геттеры/сеттеры domain и api-key в `localStorage`

## Порядок реализации

1. Удалить демо-файлы
2. Мигрировать с TS на JS
3. Создать `vite.config.js` с proxy, установить `axios`
4. Создать `src/api.js`, `src/AppService.js`, `src/router.js`
5. Реализовать модуль **Settings** (SettingsPage + SettingsService + guard в router.js)
6. Реализовать модуль **Auth** (LoginPage + AuthService)
7. Реализовать модуль **Issue**: IssueService → IssueListPage → IssueDetailPage → IssueKanbanPage
8. Реализовать модуль **Project**: ProjectService → ProjectListPage → ProjectDetailPage
9. Реализовать модуль **User**: UserService + UserAvatar
10. Настроить `App.vue` с AppBar, боковой навигацией
