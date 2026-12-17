import { useEffect, useState } from 'react';
import { istNow, type IstNow } from '../lib/hours';

/** Live IST clock, refreshed every 20 seconds. */
export function useNow(): IstNow {
  const [now, setNow] = useState<IstNow>(istNow);
  useEffect(() => {
    const t = window.setInterval(() => setNow(istNow()), 20000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}
