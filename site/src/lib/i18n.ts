// Words on the website, in Persian (default), English and German. No em dashes, please.
import type { Item, Lang } from "./content";
import { BASE } from "./content";

export const LANGS: Lang[] = ["fa", "en", "de"];
export const BOT_URL = "https://t.me/cisauzkbot";
export const CHANNEL_URL = "https://t.me/CISA2023channel";
export const EMAIL = "cisa-info@uni-koeln.de";
export const INSTAGRAM_URL = "https://www.instagram.com/cisa.uni.koeln/";

export const T = {
  fa: {
    dir: "rtl", name: "سیزا", fullName: "انجمن دانشجویان ایرانی دانشگاه کلن",
    tagline: "رویدادها، خبرها، پادکست و عکس‌های جامعه دانشجویان ایرانی در کلن.",
    nav: { events: "رویدادها", news: "بلاگ", podcast: "پادکست", photos: "عکس‌ها", about: "درباره ما" },
    openBot: "ربات تلگرام سیزا", channel: "کانال تلگرام",
    nextEvent: "رویداد بعدی", allEvents: "همه رویدادها", upcoming: "رویدادهای پیش رو", past: "رویدادهای گذشته",
    noEvents: "فعلاً رویدادی در پیش نیست. به‌زودی سر بزنید!",
    latestNews: "تازه‌ترین پست‌ها", allNews: "همه پست‌ها", readMore: "ادامه",
    latestEpisode: "تازه‌ترین قسمت", allEpisodes: "همه قسمت‌ها", listen: "گوش دادن در",
    photos: "عکس‌ها", allPhotos: "همه عکس‌ها", photosIntro: "لحظه‌هایی از برنامه‌های سیزا. شما هم عکس دارید؟ در ربات «پیام به تیم» را بزنید و بفرستید.",
    days: "روز", hours: "ساعت", minutes: "دقیقه", seconds: "ثانیه",
    startsIn: "مانده تا شروع", untilDay: "مانده تا روز برنامه", daysLeft: "روز مانده", happening: "همین حالا در جریان است", over: "این رویداد به پایان رسیده",
    timeTba: "ساعت به‌زودی اعلام می‌شود",
    register: "ثبت‌نام", map: "نقشه", calendar: "افزودن به تقویم", inChannel: "دیدن در کانال تلگرام",
    translated: "", back: "بازگشت",
    remind: "یادآوری بگیرید", remindText: "در ربات تلگرام سیزا، یادآوری را روشن کنید تا یک روز و یک ساعت قبل از هر رویداد خبردار شوید.",
    aboutTitle: "درباره سیزا",
    aboutText: "انجمن دانشجویان ایرانی دانشگاه کلن (CISA) از سال ۲۰۱۱ یک گروه دانشجویی در دانشگاه کلن است. ما برنامه‌های فرهنگی، طبیعت‌گردی، ورکشاپ، شب فیلم و جشن‌هایی مثل یلدا برگزار می‌کنیم، از دانشجویان ایرانی در دانشگاه حمایت می‌کنیم و پادکست سیزاکست را منتشر می‌کنیم.",
    contactTitle: "تماس با ما", contactText: "ساده‌ترین راه: در ربات تلگرام سیزا دکمه «پیام به تیم» را بزنید. تیم همان‌جا جواب می‌دهد.",
    impressum: "Impressum", privacy: "Datenschutz", footerNote: "سیزا یک گروه دانشجویی مستقل است. دانشگاه کلن مسئول محتوای این سایت نیست.",
    langName: "فارسی", photoOf: "عکس",
  },
  en: {
    dir: "ltr", name: "CISA", fullName: "Cologne Iranian Students Association",
    tagline: "Events, news, podcast and photos from the Iranian student community in Cologne.",
    nav: { events: "Events", news: "Blog", podcast: "Podcast", photos: "Photos", about: "About" },
    openBot: "CISA Telegram bot", channel: "Telegram channel",
    nextEvent: "Next event", allEvents: "All events", upcoming: "Upcoming events", past: "Past events",
    noEvents: "No upcoming events right now. Check back soon!",
    latestNews: "Latest posts", allNews: "All posts", readMore: "Read more",
    latestEpisode: "Latest episode", allEpisodes: "All episodes", listen: "Listen on",
    photos: "Photos", allPhotos: "All photos", photosIntro: "Moments from CISA events. Got photos? Open the bot, tap \"Message the team\" and send them.",
    days: "days", hours: "hours", minutes: "min", seconds: "sec",
    startsIn: "until it starts", untilDay: "until the day", daysLeft: "days to go", happening: "Happening now", over: "This event is over",
    timeTba: "time to be announced",
    register: "Register", map: "Map", calendar: "Add to calendar", inChannel: "View in Telegram channel",
    translated: "Translated from Persian", back: "Back",
    remind: "Get reminders", remindText: "Turn on reminders in the CISA Telegram bot to hear about every event one day and one hour before.",
    aboutTitle: "About CISA",
    aboutText: "The Cologne Iranian Students Association (CISA) has been a student group at the University of Cologne since 2011. We organise cultural evenings, hikes, workshops, film nights and celebrations like Yalda, support Iranian students at the university, and make the CISA Cast podcast.",
    contactTitle: "Contact", contactText: "The easiest way: open the CISA Telegram bot and tap \"Message the team\". The team answers right there.",
    impressum: "Impressum", privacy: "Datenschutz", footerNote: "CISA is an independent student group. The University of Cologne is not responsible for this site's content.",
    langName: "English", photoOf: "Photo",
  },
  de: {
    dir: "ltr", name: "CISA", fullName: "Cologne Iranian Students Association",
    tagline: "Events, News, Podcast und Fotos der iranischen Studierenden in Köln.",
    nav: { events: "Events", news: "Blog", podcast: "Podcast", photos: "Fotos", about: "Über uns" },
    openBot: "CISA-Telegram-Bot", channel: "Telegram-Kanal",
    nextEvent: "Nächstes Event", allEvents: "Alle Events", upcoming: "Kommende Events", past: "Vergangene Events",
    noEvents: "Gerade keine kommenden Events. Schau bald wieder vorbei!",
    latestNews: "Neueste Beiträge", allNews: "Alle Beiträge", readMore: "Weiterlesen",
    latestEpisode: "Neueste Folge", allEpisodes: "Alle Folgen", listen: "Anhören auf",
    photos: "Fotos", allPhotos: "Alle Fotos", photosIntro: "Momente von CISA-Events. Du hast Fotos? Öffne den Bot, tippe auf „Nachricht ans Team“ und schick sie uns.",
    days: "Tage", hours: "Std.", minutes: "Min.", seconds: "Sek.",
    startsIn: "bis zum Beginn", untilDay: "bis zum Tag", daysLeft: "Tage noch", happening: "Läuft gerade", over: "Dieses Event ist vorbei",
    timeTba: "Uhrzeit folgt",
    register: "Anmelden", map: "Karte", calendar: "In den Kalender", inChannel: "Im Telegram-Kanal ansehen",
    translated: "Aus dem Persischen übersetzt", back: "Zurück",
    remind: "Erinnerungen", remindText: "Schalte im CISA-Telegram-Bot Erinnerungen ein: einen Tag und eine Stunde vor jedem Event.",
    aboutTitle: "Über CISA",
    aboutText: "Die Cologne Iranian Students Association (CISA) ist seit 2011 eine Studierendengruppe an der Universität zu Köln. Wir organisieren Kulturabende, Wanderungen, Workshops, Filmabende und Feste wie Yalda, unterstützen iranische Studierende an der Uni und machen den Podcast CISA Cast.",
    contactTitle: "Kontakt", contactText: "Am einfachsten: Öffne den CISA-Telegram-Bot und tippe auf „Nachricht ans Team“. Das Team antwortet direkt dort.",
    impressum: "Impressum", privacy: "Datenschutz", footerNote: "CISA ist eine unabhängige Studierendengruppe. Die Universität zu Köln ist nicht für die Inhalte dieser Seite verantwortlich.",
    langName: "Deutsch", photoOf: "Foto",
  },
} as const;

export type Strings = (typeof T)["fa"];
export const t = (lang: Lang) => T[lang] as unknown as Strings;

const SECTION: Record<string, string> = { events: "events", posts: "blog", podcasts: "podcast", gallery: "photos" };

/** URL for a page in a language: fa lives at the root, en at /en/, de at /de/. */
export function url(lang: Lang, ...parts: string[]): string {
  const p = parts.filter(Boolean).join("/");
  const prefix = lang === "fa" ? BASE : `${BASE}${lang}/`;
  return p ? `${prefix}${p}/` : prefix;
}
export const itemUrl = (lang: Lang, item: Item) => url(lang, SECTION[item.kind], item.slug);

// German date style everywhere: 19.12.2026, 19:00 (weekday in the reader's language)
const WEEKDAY_LOCALE: Record<Lang, string> = { fa: "fa-IR", en: "en-GB", de: "de-DE" };

function berlinParts(d: Date) {
  const parts = new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(d);
  const p = (t: string) => parts.find((x) => x.type === t)?.value ?? "";
  return { day: p("day"), month: p("month"), year: p("year"), hour: p("hour"), minute: p("minute") };
}

export function fmtDate(d: Date, lang: Lang, withTime = true, withWeekday = true): string {
  const { day, month, year, hour, minute } = berlinParts(d);
  const wd = new Intl.DateTimeFormat(WEEKDAY_LOCALE[lang], { timeZone: "Europe/Berlin", weekday: lang === "fa" ? "long" : "short" }).format(d);
  const date = lang === "fa" ? `\u2066${day}.${month}.${year}\u2069` : `${day}.${month}.${year}`;
  let out: string;
  if (lang === "fa") out = `${withWeekday ? wd + " " : ""}${date}${withTime ? `، ساعت ${hour}:${minute}` : ""}`;
  else if (lang === "de") out = `${withWeekday ? wd + ", " : ""}${date}${withTime ? `, ${hour}:${minute} Uhr` : ""}`;
  else out = `${withWeekday ? wd + ", " : ""}${date}${withTime ? `, ${hour}:${minute}` : ""}`;
  return digits(out, lang);
}

export function fmtDay(d: Date, lang: Lang): { day: string; month: string } {
  const { day, month } = berlinParts(d);
  return { day: digits(day, lang), month: digits(month, lang) };
}

/** 2026.11.27, always reading left to right (also inside Persian text). */
export function fmtYMD(iso: string, lang: Lang): string {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return "\u2066" + digits(`${y}.${m}.${d}`, lang) + "\u2069";
}

export function fmtPublished(iso: string, lang: Lang): string {
  return fmtDate(new Date(`${iso}T12:00:00Z`), lang, false, false);
}

export const digits = (s: string | number, lang: Lang) =>
  lang === "fa" ? String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(s);
