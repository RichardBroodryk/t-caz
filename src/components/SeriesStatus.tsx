"use client";

import { useEffect, useState } from "react";

// "On now" / "Coming up" / "Finished", worked out from the visitor's own
// date, so the label stays right between site rebuilds.
export default function SeriesStatus({ start, end }: { start?: string; end?: string }) {
  const [label, setLabel] = useState<string | null>(null);
  useEffect(() => {
    if (!start || !end) {
      setLabel("Dates to come");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    setLabel(today < start ? "Coming up" : today > end ? "Finished" : "On now");
  }, [start, end]);
  if (!label) return null;
  const cls = label === "On now" ? "status-badge live" : label === "Finished" ? "status-badge done" : "status-badge";
  return <span className={cls}>{label}</span>;
}
