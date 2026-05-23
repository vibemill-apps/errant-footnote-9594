"use client";

import { TimelineEvent } from '@/lib/data';

export default function TimelinePanel({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="space-y-0">
      {events.map((event, idx) => (
        <div key={idx} className="relative pl-8 pb-6 border-l-2 border-rose-700/40 last:pb-0">
          {/* Dot */}
          <div className="absolute left-[-7px] top-0 w-3 h-3 rounded-full bg-rose-500 border-2 border-slate-950" />
          <div className="text-xs text-rose-400/80 font-medium mb-1">{event.date}</div>
          <div className="text-sm font-semibold text-slate-200">{event.title}</div>
          <div className="text-sm text-slate-400 mt-1 leading-relaxed">{event.description}</div>
        </div>
      ))}
    </div>
  );
}
