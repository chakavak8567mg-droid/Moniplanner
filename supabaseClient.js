import { createClient } from '@supabase/supabase-js';

/**
 * فاز ۲: اتصال به دیتابیس ابری Supabase برای:
 * 1. ثبت‌نام و ورود اختصاصی کاربران (ایمیل + رمز عبور)
 * 2. سینک خودکار اطلاعات بین موبایل و کامپیوتر
 * 3. بررسی وضعیت اشتراک پولی (قفل نرم‌افزار)
 *
 * برای فعال‌سازی، مقادیر VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY
 * را در فایل .env یا تنظیمات GitHub Secrets قرار دهید.
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isCloudEnabled = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isCloudEnabled
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
