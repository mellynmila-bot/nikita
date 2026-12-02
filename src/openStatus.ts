import { SITE } from "./site.config";

const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function hoursFor(weekdayIdx: number) {
  return weekdayIdx === 0 || weekdayIdx === 6 ? SITE.hours.weekend : SITE.hours.weekdays;
}

export function getOpenStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE.tz,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const wdName = parts.find((p) => p.type === "weekday")!.value.slice(0, 3);
  const wd = WD.indexOf(wdName);
  const cur =
    (Number(parts.find((p) => p.type === "hour")!.value) % 24) * 60 +
    Number(parts.find((p) => p.type === "minute")!.value);
  const today = hoursFor(wd);

  if (cur >= toMin(today.open) && cur < toMin(today.close)) {
    return { isOpen: true, time: today.close };
  }
  if (cur < toMin(today.open)) {
    return { isOpen: false, time: today.open };
  }
  return { isOpen: false, time: hoursFor((wd + 1) % 7).open };
}
