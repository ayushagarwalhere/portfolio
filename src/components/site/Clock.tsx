"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

// Local time in Hamirpur; renders empty on the server to avoid a hydration mismatch.
export default function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="label tabular-nums" aria-label="Local time in India">
      IST {now || "--:--:--"}
    </p>
  );
}
