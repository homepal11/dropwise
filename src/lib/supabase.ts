import { createClient } from '@supabase/supabase-js';

// Вытаскиваем переменные из окружения Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Проверка на ошибки (выведется в консоль браузера F12, если что-то не так)
if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    "❌ Ошибка подключения Supabase! Проверь файл .env в корне проекта. " +
    "Переменные должны начинаться с VITE_"
  );
}

// Создаем и экспортируем клиент
export const supabase = createClient(supabaseUrl, supabaseAnonKey);