![Image alt](https://github.com/michael199619/nota-frontend/raw/main/assets/main.png)

# Gallery-nota

Срм для парфюмеров и аналитики

## Технологии

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Axios

## Установка

```bash
cd frontend
npm install
```

## Запуск

```bash
npm run dev
```

Приложение будет доступно на http://localhost:3000

## Сборка

```bash
npm run build
```

## Структура проекта

```
src/
├── components/     # Переиспользуемые компоненты
├── layouts/        # Layout компоненты
├── pages/          # Страницы приложения
├── services/       # API сервисы
├── types/          # TypeScript типы
├── App.tsx         # Главный компонент
└── main.tsx        # Точка входа
```

## API

Приложение использует прокси для API запросов к `/api`, который перенаправляется на `http://localhost:2004` (админ API).

