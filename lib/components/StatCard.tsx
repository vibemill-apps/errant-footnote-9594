"use client";

import { useState } from 'react';
import { Stat } from '@/lib/data';

export default function StatCard({ stat }: { stat: Stat }) {
  const [showTooltip, setShowTooltip] = useState(false);

  const changeColor =
    stat.changeType === 'up'
      ? 'text-rose-400'
      : stat.changeType === 'down'
      ? 'text-emerald-400'
      : 'text-slate-400';

  return (
    <div
      className="relative bg-slate-900/70 border border-slate-800 rounded-xl p-4 hover:border-rose-700 transition cursor-default"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">
        {stat.label}
      </div>
      <div className="text-3xl font-bold text-white">
        {stat.value}
      </div>
      {stat.change && (
        <div className={`text-xs mt-1 ${changeColor}`}>
          {stat.change}
        </div>
      )}

      {/* Hover tooltip */}
      {showTooltip && stat.detail && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-lg p-3 shadow-xl z-10 text-sm text-slate-300">
          {stat.detail}
        </div>
      )}
    </div>
  );
}
