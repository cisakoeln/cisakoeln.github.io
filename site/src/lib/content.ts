// Reads ../content: the same Markdown files the Telegram bot reads and writes.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import matter from "gray-matter";

export type Lang = "fa" | "en" | "de";
export type Kind = "events" | "posts" | "podcasts" | "gallery";

export interface Item {
  kind: Kind;
  slug: string;
  title: Record<string, string>;
  body: Record<string, string>; // "fa" is the original; en/de are translations
  published: string; // YYYY-MM-DD
  start?: Date;
  end?: Date;
  timeKnown: boolean;
  place: string;
  map: string;
  link: string;
  links: { label: string; url: string }[];
  images: string[];
  thumb: string;
  videos: string[];
  byline: string;
  channel: string;
}

const ROOT = resolve(process.cwd(), "..", "content");
/** The site may live in a sub-folder (GitHub Pages: /cisa-koeln/). Root-relative paths get that prefix. */
export const BASE = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + "/";
export const asset = (p: string) => (p.startsWith("/") ? BASE + p.slice(1) : p);
export const unbase = (p: string) => (p.startsWith(BASE) ? "/" + p.slice(BASE.length) : p);
const TZ = "Europe/Berlin";

/** Offset of Europe/Berlin at a given moment, e.g. "+01:00". */
function berlinOffset(utcGuess: Date): string {
  const part = new Intl.DateTimeFormat("en-US", { timeZone: TZ, timeZoneName: "longOffset" })
    .formatToParts(utcGuess)
    .find((p) => p.type === "timeZoneName")?.value ?? "GMT+01:00";
  const m = part.match(/GMT([+-]\d{2}):?(\d{2})?/);
  return m ? `${m[1]}:${m[2] ?? "00"}` : "+01:00";
}

function parseStart(v: unknown): { date?: Date; timeKnown: boolean } {
  if (v === undefined || v === null || v === "") return { timeKnown: true };
  if (v instanceof Date) {
    // YAML turned a bare date into midnight UTC: treat as "day known, time not yet"
    const iso = v.toISOString();
    if (iso.endsWith("T00:00:00.000Z")) {
      const day = iso.slice(0, 10);
      return { date: new Date(`${day}T00:00:00${berlinOffset(new Date(`${day}T12:00:00Z`))}`), timeKnown: false };
    }
    return { date: v, timeKnown: true };
  }
  const s = String(v).trim().replace(" ", "T");
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return { date: new Date(`${s}T00:00:00${berlinOffset(new Date(`${s}T12:00:00Z`))}`), timeKnown: false };
  }
  const local = s.length === 16 ? `${s}:00` : s;
  if (/[+-]\d{2}:\d{2}$|Z$/.test(local)) return { date: new Date(local), timeKnown: true };
  return { date: new Date(`${local}${berlinOffset(new Date(`${local}Z`))}`), timeKnown: true };
}

function dateOnly(v: unknown, fallback: string): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10);
  return fallback;
}

function load(kind: Kind): Item[] {
  const dir = join(ROOT, kind);
  if (!existsSync(dir)) return [];
  const items: Item[] = [];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md") || file.startsWith("_")) continue; // "_" = hidden / draft
    const { data, content } = matter(readFileSync(join(dir, file), "utf-8"));
    if (!data.title) continue;
    const slug = file.replace(/\.md$/, "");
    const { date: start, timeKnown } = parseStart(data.start);
    if (kind === "events" && !start) continue;
    const images: string[] = Array.isArray(data.images) ? data.images.map(String) : [];
    if (data.image && !images.includes(String(data.image))) images.unshift(String(data.image));
    items.push({
      kind,
      slug,
      title: { fa: String(data.title), ...(data.title_en ? { en: String(data.title_en) } : {}), ...(data.title_de ? { de: String(data.title_de) } : {}) },
      body: { fa: content.trim(), ...(data.body_en ? { en: String(data.body_en).trim() } : {}), ...(data.body_de ? { de: String(data.body_de).trim() } : {}) },
      published: dateOnly(data.date, slug.slice(0, 10)),
      start,
      end: data.end ? parseStart(data.end).date : undefined,
      timeKnown,
      place: String(data.place ?? ""),
      map: String(data.map ?? ""),
      link: String(data.link ?? ""),
      links: Array.isArray(data.links) ? data.links.filter((l: any) => l?.url).map((l: any) => ({ label: String(l.label ?? "Link"), url: String(l.url) })) : [],
      images: images.filter((i) => i && !i.startsWith("javascript:")).map(asset),
      thumb: data.thumb && String(data.thumb).startsWith("/") ? asset(String(data.thumb)) : "",
      videos: Array.isArray(data.videos) ? data.videos.map(String).filter((v: string) => v.startsWith("/")).map(asset) : [],
      byline: String(data.byline ?? ""),
      channel: String(data.channel ?? ""),
    });
  }
  return items;
}

let cache: Record<Kind, Item[]> | null = null;
export function all(kind: Kind): Item[] {
  if (!cache) {
    cache = { events: load("events"), posts: load("posts"), podcasts: load("podcasts"), gallery: load("gallery") };
    cache.events.sort((a, b) => +a.start! - +b.start!);
    for (const k of ["posts", "podcasts", "gallery"] as Kind[]) cache[k].sort((a, b) => b.published.localeCompare(a.published));
  }
  return cache[kind];
}

export const isOver = (e: Item, now = new Date()) => +(e.end ?? e.start!) + (e.end ? 0 : 4 * 3600e3) < +now;
export const upcoming = (now = new Date()) => all("events").filter((e) => !isOver(e, now));
export const past = (now = new Date()) => all("events").filter((e) => isOver(e, now)).reverse();

export const titleFor = (i: Item, lang: Lang) => i.title[lang] ?? i.title.fa;
export function bodyFor(i: Item, lang: Lang): { text: string; translated: boolean } {
  return i.body[lang] ? { text: i.body[lang], translated: lang !== "fa" } : { text: i.body.fa, translated: false };
}

/** Every picture used anywhere, newest first, for the photo wall. */
export function allPhotos(): { src: string; item: Item }[] {
  const out: { src: string; item: Item }[] = [];
  const items = [...all("gallery"), ...all("events"), ...all("posts"), ...all("podcasts")]
    .sort((a, b) => b.published.localeCompare(a.published));
  const seen = new Set<string>();
  for (const it of items) for (const src of it.images) if (!seen.has(src)) { seen.add(src); out.push({ src, item: it }); }
  return out;
}

/** Plain text -> safe HTML paragraphs with clickable links and **bold**. */
export function renderBody(text: string): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return text
    .trim()
    .split(/\n{2,}/)
    .map((para) => {
      let h = esc(para);
      h = h.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      h = h.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener" target="_blank">$1</a>');
      h = h.replace(/(^|[\s(])(https?:\/\/[^\s<]+)/g, (_m, pre, url) => `${pre}<a href="${url}" rel="noopener" target="_blank" dir="ltr">${url.replace(/^https?:\/\//, "").slice(0, 48)}</a>`);
      h = h.replace(/(^|\s)@([A-Za-z0-9_]{4,32})/g, '$1<a href="https://t.me/$2" rel="noopener" target="_blank" dir="ltr">@$2</a>');
      return `<p>${h.replace(/\n/g, "<br>")}</p>`;
    })
    .join("\n");
}

export function excerpt(text: string, n = 140): string {
  const flat = text.replace(/\*\*/g, "").replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
  return flat.length > n ? flat.slice(0, n).replace(/\s+\S*$/, "") + "…" : flat;
}
