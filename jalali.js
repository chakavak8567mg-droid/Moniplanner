// ابزار قالب‌بندی تاریخ و اعداد برای ۴ زبان (فارسی، عربی، انگلیسی، فرانسوی)
export function formatDigits(input, lang = 'fa') {
  const str = String(input);
  if (lang === 'fa') {
    const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return str.replace(/\d/g, (d) => persian[Number(d)]);
  }
  if (lang === 'ar') {
    const arabic = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return str.replace(/\d/g, (d) => arabic[Number(d)]);
  }
  return str;
}

// حفظ سازگاری با نسخه قبل
export function toPersianDigits(input, lang = 'fa') {
  return formatDigits(input, lang);
}

export function getDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatFullDate(date = new Date(), lang = 'fa') {
  const localeMap = {
    fa: 'fa-IR',
    ar: 'ar-EG',
    en: 'en-US',
    fr: 'fr-FR',
  };
  const locale = localeMap[lang] || 'fa-IR';
  try {
    const weekday = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date);
    const day = new Intl.DateTimeFormat(locale, { day: 'numeric' }).format(date);
    const month = new Intl.DateTimeFormat(locale, { month: 'long' }).format(date);
    if (lang === 'en') {
      return `${weekday}, ${month} ${day}`;
    }
    return `${weekday} ${day} ${month}`;
  } catch {
    return date.toLocaleDateString(locale);
  }
}

export function formatJalaliFull(date = new Date(), lang = 'fa') {
  return formatFullDate(date, lang);
}

export function formatDayNumber(date = new Date(), lang = 'fa') {
  const localeMap = { fa: 'fa-IR', ar: 'ar-EG', en: 'en-US', fr: 'fr-FR' };
  try {
    return new Intl.DateTimeFormat(localeMap[lang] || 'fa-IR', { day: 'numeric' }).format(date);
  } catch {
    return formatDigits(date.getDate(), lang);
  }
}

export function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}
