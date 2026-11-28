# Структура проекта `konkurs-auth-api`

```
konkurs-auth-api/
├── index.js                # Точка входа Express, настройка Helmet, RateLimit, Session, CORS
├── router/router.js        # Маршруты авторизации (/login)
├── Auth/authHandlers.js    # Логика JWT + bcrypt
├── Database/db.js          # Пул подключений MySQL2
├── .env.example            # Шаблон переменных окружения
├── .gitignore
└── .ai/project_structure.md
```
