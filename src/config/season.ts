// Karkidakam season dates shown on /karkidaka-chikitsa/.
// Update once a year (by April) against the Kerala almanac (panchangam).
// The page title and headings pull the year from here, so a stale year is
// the only thing that goes out of date.
//
// 2027 values: Karkidakam 1 follows Karkata Sankranti (17 July in 2026);
// Karkidaka Vavu 2027 is listed as 2 August 2027. Exact day confirmed nearer
// the season, so the copy says "on or around".
export const KARKIDAKAM = {
  year: 2027,
  start: '17 July 2027',
  end: '16 August 2027',
  vavu: '2 August 2027',
} as const;
