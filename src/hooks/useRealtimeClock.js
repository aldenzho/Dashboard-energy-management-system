import { useState, useEffect } from 'react';

/**
 * useRealtimeClock — returns live date & time strings.
 * Isolated hook: edit here won't affect any component except
 * those that explicitly import it.
 */
export function useRealtimeClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  const dateStr = `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())}`;
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  return { dateStr, timeStr, now };
}
