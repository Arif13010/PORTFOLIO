import { useEffect, useState } from "react";

function getHyderabadTime(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "14:00:00";
  }
}

/** Isolated live IST clock so 1-second ticks only re-render this span. */
export default function HyderabadClock() {
  const [istClock, setIstClock] = useState<string>(getHyderabadTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIstClock(getHyderabadTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums">IST {istClock}</span>;
}
