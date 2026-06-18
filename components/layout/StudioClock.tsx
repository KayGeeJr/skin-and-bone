"use client";

import { useEffect, useState } from "react";
import { zeroPad } from "@/lib/utils";

export default function StudioClock() {
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    function update() {
      const now = new Date();
      const cpt = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Johannesburg" }));
      const h = cpt.getHours();
      const m = cpt.getMinutes();
      setTime(`${zeroPad(h)}:${zeroPad(m)}`);
      setStatus(h >= 9 && h < 18 ? "In studio" : h >= 18 && h < 22 ? "After hours" : "Sleeping");
    }
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-2">
      <span
        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${status === "In studio" ? "bg-acid animate-pulse" : "bg-grey"}`}
      />
      <span className="font-mono text-[10px] tracking-widest uppercase text-grey">
        CPT · {time} · {status}
      </span>
    </div>
  );
}
