# Flora Backend

Серверна частина фінального проєкту Flora

## Технології

- Node.js
- Express
- PostgreSQL
- Sequelize
- Joi
- Multer
- Swagger UI

## Локальний запуск

У папці `backend` виконати:

```bash
npm install
npm run db:create
npm run dev
```

За стандартної Homebrew-інсталяції логін і пароль у `.env` вказувати не потрібно. Якщо PostgreSQL встановлений з окремим користувачем і паролем, розкоментувати `DB_USER` та `DB_PASSWORD`

Після запуску:

- API: `http://localhost:3000/api/bouquets`
- Swagger UI: `http://localhost:3000/api-docs`
- Health check: `http://localhost:3000/api/health`

При першому запуску таблиця створюється автоматично та додаються початкові букети.

## Endpoint-и

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/bouquets` | Отримати всі букети |
| GET | `/api/bouquets/:id` | Отримати букет за id |
| POST | `/api/bouquets` | Створити букет |
| PUT | `/api/bouquets/:id` | Оновити букет |
| DELETE | `/api/bouquets/:id` | Видалити букет |
| PATCH | `/api/bouquets/:id/favorite` | Змінити favorite |
| PATCH | `/api/bouquets/:id/photo` | Завантажити нове фото |

Для завантаження фото використовується `multipart/form-data`, назва поля — `photo`.

## Авто перевірка API

Коли сервер уже запущений треба в іншому терміналі виконати:

```bash
npm run smoke
```
