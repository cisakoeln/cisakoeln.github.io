// "Add to calendar" files for events whose time is known.
import type { APIRoute } from "astro";
import { all } from "../../lib/content";

export function getStaticPaths() {
  return all("events").filter((e) => e.timeKnown).map((e) => ({ params: { slug: e.slug }, props: { e } }));
}

const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const clean = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export const GET: APIRoute = ({ props }) => {
  const e = props.e as ReturnType<typeof all>[number];
  const end = e.end ?? new Date(+e.start! + 2 * 3600e3);
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//CISA Koeln//Website//EN", "BEGIN:VEVENT",
    `UID:${e.slug}@cisa-koeln`, `DTSTAMP:${fmt(new Date())}`, `DTSTART:${fmt(e.start!)}`, `DTEND:${fmt(end)}`,
    `SUMMARY:${clean(e.title.fa)}`, ...(e.place ? [`LOCATION:${clean(e.place)}`] : []),
    `DESCRIPTION:${clean(e.body.fa.slice(0, 900))}`, "END:VEVENT", "END:VCALENDAR",
  ];
  return new Response(lines.join("\r\n") + "\r\n", { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
