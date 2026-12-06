# LifeOS

React + TypeScript + Vite + Tailwind + Recharts + Supabase.

## Запуск

1. Создайте проект на [supabase.com](https://supabase.com).
2. В **SQL Editor** выполните файл `supabase/schema.sql` (таблицы и Row Level Security).
3. Скопируйте `.env.example` в `.env` и заполните `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY`
   (Project Settings → API). Используйте только **anon public** key.
4. В **Authentication → URL Configuration** добавьте адрес приложения (`http://localhost:5173`)
   в Site URL и Redirect URLs: это нужно для писем подтверждения и сброса пароля.

```
npm install
npm run dev
```

## Разделы

Адрес хранит текущий раздел: `#/dashboard`, `#/tasks`, `#/habits`, `#/goals`, `#/calendar`, `#/analytics`, `#/profile`.
Перезагрузка страницы и кнопки «Назад/Вперёд» работают как в обычном сайте.

## Безопасность

- В приложении используется только публичный anon key. Ключ `service_role` на клиент не попадает.
- Все таблицы защищены RLS: пользователь читает и изменяет только строки со своим `user_id`.
- Анонимный доступ к таблицам закрыт.
