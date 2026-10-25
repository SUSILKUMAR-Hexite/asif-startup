const tz = "Asia/Kolkata";

const parse = (iso: string) => new Date(iso.length === 10 ? `${iso}T00:00:00+05:30` : iso);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: tz }).format(parse(iso));

export const formatDay = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "2-digit", timeZone: tz }).format(parse(iso));

export const formatMonth = (iso: string) => new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: tz }).format(parse(iso));

export const formatMonthYear = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: tz }).format(parse(iso));
