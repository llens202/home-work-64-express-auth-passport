# Express Auth — Passport Local та Sessions

## Опис проєкту

Навчальний сервер, створений за допомогою Node.js та Express.js. Проєкт демонструє реалізацію реєстрації користувачів, авторизації через Passport Local Strategy, керування сесіями та захисту маршрутів.

Також проєкт містить приклади маршрутизації, middleware, шаблонізаторів Pug та EJS, обробки помилок і роботи зі статичними файлами.

## Технології

- Node.js
- Express.js
- Passport.js
- Passport Local Strategy
- express-session
- bcryptjs
- Pug
- EJS
- dotenv
- JavaScript (ES Modules)

## Реалізований функціонал

### 1. Реєстрація користувачів

- Реєстрація за ім'ям, електронною поштою та паролем.
- Перевірка обов'язкових полів.
- Перевірка, чи зареєстрована електронна пошта.
- Хешування пароля за допомогою `bcryptjs`.
- Збереження зареєстрованих користувачів у масиві в пам'яті.

### 2. Авторизація через Passport Local

- Використання `passport-local` для перевірки електронної пошти та пароля.
- Пошук користувача за електронною поштою.
- Перевірка пароля за допомогою `bcrypt.compare()`.
- Створення сесії після успішної авторизації.
- Повернення відповіді про успішний вхід або помилку авторизації.

### 3. Керування сесіями

- Використання `express-session`.
- Збереження ідентифікатора користувача в сесії за допомогою `passport.serializeUser()`.
- Відновлення інформації про користувача через `passport.deserializeUser()`.
- Використання cookie для підтримання сесії між запитами.
- Налаштування параметрів cookie `httpOnly` та `secure`.

### 4. Вихід із системи

- Реалізація маршруту виходу через `req.logout()`.
- Завершення авторизованої сесії.
- Перевірка доступу до захищених маршрутів після виходу.

### 5. Захищені маршрути

- Перевірка авторизації за допомогою `req.isAuthenticated()`.
- Надання доступу до захищених маршрутів лише авторизованим користувачам.
- Повернення статусу `401 Unauthorized`, якщо користувач не авторизований.

### 6. Додатковий функціонал

- CRUD-маршрути для роботи з користувачами.
- Маршрути для роботи зі статтями.
- Middleware для базової авторизації та перевірки введених даних.
- Логування HTTP-запитів.
- Централізована обробка помилок.
- Налаштування теми через окремі маршрути.
- Відображення сторінок за допомогою Pug та EJS.
- Обслуговування статичних файлів із папки `public`.

## Структура проєкту

```text
home-work-64-express-auth-passport/
├── config/
│   └── passport.js
├── controllers/
│   ├── articlesController.js
│   ├── authController.js
│   ├── rootController.js
│   ├── themeController.js
│   └── usersController.js
├── data/
│   └── users.js
├── middlewares/
│   ├── basicAuth.js
│   ├── checkArticleAccess.js
│   ├── errorHandler.js
│   ├── logRequests.js
│   ├── sessionMiddleware.js
│   └── usersMiddleware.js
├── public/
│   ├── favicon.ico
│   └── styles.css
├── routes/
│   ├── articlesRoutes.js
│   ├── authRoutes.js
│   ├── themeRoutes.js
│   └── usersRoutes.js
├── views/
│   ├── articles/
│   │   ├── index.ejs
│   │   └── show.ejs
│   └── users/
│       ├── index.pug
│       └── show.pug
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Встановлення та запуск

### 1. Клонування репозиторію

```bash
git clone https://github.com/llens202/home-work-64-express-auth-passport
```

Перейди до папки проєкту:

```bash
cd home-work-64-express-auth-passport
```

### 2. Встановлення залежностей

```bash
npm install
```

### 3. Налаштування змінних середовища

Створи файл `.env` у кореневій папці проєкту.

Приклад налаштувань:

```env
SESSION_SECRET=your_session_secret
NODE_ENV=development
```

Заміни `your_session_secret` на власне випадкове секретне значення.

Не додавай справжні секрети до GitHub. Файл `.env` має бути внесений до `.gitignore`.

### 4. Запуск сервера

```bash
node server.js
```

Після запуску сервер буде доступний за адресою:

`http://localhost:3000`

## Основні маршрути авторизації

| Метод | Маршрут | Призначення |
|---|---|---|
| POST | `/auth/register` | Реєстрація користувача |
| POST | `/auth/login` | Авторизація через Passport Local |
| POST | `/auth/logout` | Вихід із системи |
| GET | `/protected` | Перевірка доступу до захищеного маршруту |
| GET | `/users` | Отримання списку користувачів із перевіркою авторизації |

## Приклади запитів

Для тестування API можна використовувати Postman.

### Реєстрація

**POST** `/auth/register`

Тіло запиту у форматі JSON:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "123456"
}
```

Очікуваний результат: `201 Created`.

### Авторизація

**POST** `/auth/login`

```json
{
  "email": "test@example.com",
  "password": "123456"
}
```

Після успішної авторизації сервер створює сесію, а клієнт отримує session cookie.

Очікуваний результат: `200 OK`.

### Перевірка захищеного маршруту

**GET** `/protected`

- Авторизований користувач із дійсною сесією отримує `200 OK`.
- Неавторизований користувач отримує `401 Unauthorized`.

Для перевірки в Postman потрібно зберегти та передавати cookie сесії після входу.

### Вихід із системи

**POST** `/auth/logout`

Після успішного виходу сесія користувача завершується. Подальший запит до `/protected` без авторизації має поверт