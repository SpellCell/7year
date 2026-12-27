import { useEffect, useState } from 'react';
import { startDate, seasonDefinitions } from './data.js';

function calendarDuration(from, to) {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();
  if (days < 0) {
    months -= 1;
    days += new Date(to.getFullYear(), to.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

function countSeasonCycles(from, to) {
  const counts = Object.fromEntries(seasonDefinitions.map((season) => [season.key, 0]));
  const cursor = new Date(from.getFullYear(), from.getMonth(), 1);

  // Count the season already in progress when the relationship began,
  // then count each new season that starts before the current date.
  while (cursor <= to) {
    const season = seasonDefinitions.find((item) => item.startMonth === cursor.getMonth());
    if (season) counts[season.key] += 1;
    cursor.setMonth(cursor.getMonth() + 1);
  }
  return counts;
}

export function useRelationshipTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const elapsed = Math.max(0, now.getTime() - startDate.getTime());
  const totalSeconds = Math.floor(elapsed / 1000);

  return {
    ...calendarDuration(startDate, now),
    totalDays: Math.floor(elapsed / 86400000),
    totalHours: Math.floor(elapsed / 3600000),
    totalMinutes: Math.floor(elapsed / 60000),
    seconds: totalSeconds % 60,
    seasons: countSeasonCycles(startDate, now)
  };
}