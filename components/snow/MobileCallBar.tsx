"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SnowCallNow } from "@/components/snow/SnowCallNow";

export function MobileCallBar() {
  const [quoteVisible, setQuoteVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("quote");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setQuoteVisible(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (quoteVisible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <SnowCallNow tone="bar" showLabel={false} />
      <Link
        href="#quote"
        className="inline-flex min-h-14 items-center justify-center bg-[color:var(--y)] px-2 font-label text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-deep)] hover:bg-[color:var(--yellow-dark)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
      >
        Quote
      </Link>
    </div>
  );
}
