# Конкурсный Auth API (`konkurs-auth-api`)

Защищённый REST API авторизации на Node.js / Express + MySQL, подготовленный для конкурсного фронтенда на Angular (`http://localhost:4200`).

## Возможности
- Аутентификация с `bcrypt`, выдачей access-токена и `httpOnly` refresh-cookie.
- Защита маршрутов: `helmet`, `express-rate-limit` (100 запросов за 15 минут с одного IP), `express-session` (`sameSite: 'strict'`).
- Пул соединений с MySQL (`mysql2`).

## Настройка и запуск
1. Скопируйте `.env.example` в `.env` и заполните ключи и параметры MySQL.
2. Установите зависимости и запустите:
```bash
npm install
npm start
```
