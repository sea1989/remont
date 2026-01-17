# Сайт по ремонту квартир в Москве - РемонтПро

Полнофункциональный full-stack сайт по ремонту квартир в Москве с Next.js фронтендом и минимальным Nest.js бэкендом.

## Технологический стек

### Frontend
- **Next.js 14+** (App Router, SSR/SSG) с TypeScript
- **React 18+** с Ant Design для UI компонентов
- **Tailwind CSS** для кастомных стилей
- Статические JSON данные для услуг, отзывов и блога

### Backend
- **Nest.js** с TypeScript (минимальный API)
- Только POST `/api/requests` для отправки заявок
- **Nodemailer** для отправки email
- **Axios** + Telegram Bot API для отправки в Telegram

## Структура проекта

```
site-remont/
├── frontend/          # Next.js приложение
│   ├── app/           # Страницы (App Router)
│   ├── components/    # React компоненты
│   ├── data/          # Статические JSON данные
│   └── lib/           # Утилиты
├── backend/           # Nest.js API
│   └── src/
│       └── requests/  # Модуль отправки заявок
└── README.md
```

## Установка и запуск

### Frontend

1. Перейдите в папку frontend:
```bash
cd frontend
```

2. Установите зависимости (если еще не установлены):
```bash
npm install
```

3. Запустите dev-сервер:
```bash
npm run dev
```

Frontend будет доступен по адресу: http://localhost:3000

### Backend

1. Перейдите в папку backend:
```bash
cd backend
```

2. Установите зависимости (если еще не установлены):
```bash
npm install
```

3. Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

4. Настройте переменные окружения в `.env` (см. раздел "Настройка email и Telegram")

5. Запустите dev-сервер:
```bash
npm run dev
```

Backend будет доступен по адресу: http://localhost:3001

## Настройка отправки заявок

### Email (Nodemailer)

Для настройки отправки email через Gmail:

1. Создайте файл `.env` в папке `backend`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=ваш-email@gmail.com
EMAIL_PASS=ваш-пароль-приложения
```

2. **Важно**: Для Gmail нужно использовать "Пароль приложения", а не обычный пароль:
   - Перейдите в настройки аккаунта Google
   - Включите двухфакторную аутентификацию
   - Создайте "Пароль приложения" в разделе безопасности
   - Используйте этот пароль в `EMAIL_PASS`

Для других почтовых сервисов:
- **Yandex**: `smtp.yandex.ru`, порт `465` или `587`
- **Mail.ru**: `smtp.mail.ru`, порт `465` или `587`

### Telegram Bot API

Для настройки отправки заявок в Telegram:

1. Создайте бота через [@BotFather](https://t.me/botfather) в Telegram:
   - Отправьте команду `/newbot`
   - Следуйте инструкциям
   - Сохраните полученный токен

2. Получите Chat ID:
   - Напишите боту любое сообщение
   - Откройте в браузере: `https://api.telegram.org/bot<ВАШ_ТОКЕН>/getUpdates`
   - Найдите `chat.id` в ответе

3. Добавьте в `.env`:
```env
TELEGRAM_BOT_TOKEN=ваш-токен-бота
TELEGRAM_CHAT_ID=ваш-chat-id
```

**Примечание**: Можно настроить только email, только Telegram или оба варианта одновременно. Если оба настроены, заявки будут отправляться и туда, и туда.

## Замена временных изображений

Временные placeholder изображения находятся в `frontend/public/images/`.

### Для замены изображений услуг:

1. Подготовьте изображения (рекомендуемый формат: JPEG, WebP)
2. Оптимальный размер: 800x600px
3. Замените файлы в `frontend/public/images/services/`:
   - `remont-pod-klyuch.jpg`
   - `kosmeticheskiy-remont.jpg`
   - `dizayn-interera.jpg`
   - `elektromontazh.jpg`
   - `santehnicheskie-raboty.jpg`

### Оптимизация изображений

Рекомендуется оптимизировать изображения перед использованием:
- Используйте инструменты типа [TinyPNG](https://tinypng.com/) или [Squoosh](https://squoosh.app/)
- Формат WebP обеспечивает лучшее сжатие при сохранении качества
- Next.js автоматически оптимизирует изображения через компонент `Image`

## Редактирование контента

### Услуги

Отредактируйте `frontend/data/services.json`:
- Добавьте/удалите услуги
- Измените описания, цены, FAQ
- Обновите мета-теги для SEO

### Отзывы

Отредактируйте `frontend/data/reviews.json`:
- Добавьте реальные отзывы клиентов
- Укажите корректные даты

### Блог

Отредактируйте `frontend/data/blog.json`:
- Добавьте новые статьи
- Обновите контент существующих статей
- Следуйте формату markdown для контента

## SEO настройки

Проект включает:
- **Sitemap.xml** - автоматически генерируется в `app/sitemap.ts`
- **Robots.txt** - находится в `public/robots.txt`
- **Schema.org разметка** - JSON-LD для LocalBusiness, Service, Review, FAQPage, BlogPosting
- **Мета-теги** - настроены для всех страниц

Для продакшена:
1. Установите переменную окружения `NEXT_PUBLIC_BASE_URL` с вашим доменом
2. Обновите `robots.txt` с правильным доменом

## Сборка для продакшена

### Frontend

```bash
cd frontend
npm run build
npm start
```

### Backend

```bash
cd backend
npm run build
npm run start:prod
```

## Деплой

### Frontend (Vercel, Netlify)

Frontend можно задеплоить на Vercel или Netlify:
- Подключите репозиторий
- Настройте переменные окружения
- Деплой произойдет автоматически

### Backend

Backend можно задеплоить на:
- **Heroku**
- **Railway**
- **DigitalOcean**
- **VPS** (с Node.js)

Не забудьте настроить переменные окружения на сервере.

## Разработка

### Добавление новой страницы

1. Создайте файл в `frontend/app/`
2. Добавьте маршрут в `Header.tsx`
3. Обновите `sitemap.ts` (если нужно)

### Добавление новой услуги

1. Добавьте объект в `frontend/data/services.json`
2. Добавьте изображение в `frontend/public/images/services/`
3. Страница создастся автоматически через динамический роутинг

## Поддержка

При возникновении проблем:
1. Проверьте переменные окружения в `.env`
2. Убедитесь, что все зависимости установлены
3. Проверьте логи в консоли браузера и терминала

## Выгрузка на GitHub

### Предварительные требования

1. Установите Git, если еще не установлен: [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. Создайте аккаунт на GitHub, если еще не создали: [https://github.com](https://github.com)

### Инструкция по выгрузке

1. **Создайте новый репозиторий на GitHub:**
   - Перейдите на [https://github.com/new](https://github.com/new)
   - Введите название репозитория (например, `site-remont`)
   - Выберите публичный или приватный доступ
   - **НЕ** добавляйте README, .gitignore или лицензию (они уже есть в проекте)
   - Нажмите "Create repository"

2. **Инициализируйте Git в проекте:**

   Откройте терминал в папке проекта и выполните:
   ```bash
   cd c:\Vic\site-remont
   git init
   ```

3. **Добавьте все файлы:**
   ```bash
   git add .
   ```

4. **Сделайте первый коммит:**
   ```bash
   git commit -m "Initial commit: сайт по ремонту квартир"
   ```

5. **Добавьте удаленный репозиторий GitHub:**
   
   Замените `YOUR_USERNAME` и `YOUR_REPO_NAME` на ваши данные:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```
   
   Например:
   ```bash
   git remote add origin https://github.com/username/site-remont.git
   ```

6. **Выгрузите код на GitHub:**
   ```bash
   git branch -M main
   git push -u origin main
   ```

7. **Если GitHub попросит авторизацию:**
   - Введите ваш GitHub username
   - Для пароля используйте Personal Access Token (не обычный пароль)
   - Создайте токен здесь: [https://github.com/settings/tokens](https://github.com/settings/tokens)
   - Выберите scope: `repo` (полный доступ к репозиториям)

### Обновление кода на GitHub

После внесения изменений:
```bash
git add .
git commit -m "Описание изменений"
git push
```

## Лицензия

Проект создан для коммерческого использования.
