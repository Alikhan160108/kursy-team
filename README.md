# Курсы — сайт для продажи курсов

Фронтенд на **React + Vite** с роутингом (`react-router-dom`).

🌐 **Сайт:** https://kursy-team-project.netlify.app

Страницы:

| Путь        | Страница     |
|-------------|--------------|
| `/`         | Главная      |
| `/register` | Регистрация  |
| `/login`    | Вход         |

## Запуск локально

Нужен [Node.js](https://nodejs.org/) 20.19+ (рекомендуется 22 LTS).

```bash
git clone https://github.com/Alikhan160108/kursy-team.git
cd kursy-team
npm install
npm run dev        # dev-сервер на http://localhost:5173
```

Проверить продакшен-сборку:

```bash
npm run build      # собирает проект в папку dist/
npm run preview    # открывает собранную версию на http://localhost:4173
```

## Как работать с репозиторием

Ветка `main` защищена: пушить в неё напрямую нельзя, изменения попадают только через Pull Request.

```bash
git checkout -b feature/my-change
# ...изменения...
git add .
git commit -m "Описание изменений"
git push -u origin feature/my-change
```

Потом откройте Pull Request в `main` на GitHub.

## Как работает деплой

Хостинг — **Netlify**, репозиторий подключён к нему напрямую.

- **Продакшен:** каждый merge в `main` автоматически запускает сборку (`npm run build`), и папка `dist` выкладывается на https://kursy-team-project.netlify.app.
- **Deploy Preview:** для каждого Pull Request Netlify собирает отдельную версию сайта и оставляет ссылку на неё в PR (вида `https://deploy-preview-<номер>--kursy-team-project.netlify.app`). Так изменения можно проверить до merge.
- **Настройки сборки** лежат в [`netlify.toml`](netlify.toml): build command `npm run build`, publish directory `dist`, Node 22.
- **SPA-роутинг:** файл [`public/_redirects`](public/_redirects) (`/* /index.html 200`) отдаёт `index.html` на любой путь. Поэтому `/register` и `/login` открываются по прямой ссылке и при обновлении страницы, без ошибки 404.

Если деплой упал, откройте Netlify → **Deploys** → нужный деплой → **Deploy log**: там видно, на каком шаге произошла ошибка.
