"use client";

import { useState, useMemo } from 'react';
import { Incident } from '@/lib/data';

type SortKey = 'date' | 'airport';
type SortDir = 'asc' | 'desc';

export default function IncidentTable({ incidents }: { incidents: Incident[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const sorted = useMemo(() => {
    const copy = [...incidents];
    copy.sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'date') {
        cmp = a.date.localeCompare(b.date);
      } else if (sortKey === 'airport') {
        cmp = a.airport.localeCompare(b.airport);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [incidents, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const sortIndicator = (key: SortKey) => {
    if (sortKey !== key) return '';
    return sortDir === 'asc' ? ' ▲' : ' ▼';
  };

  if (incidents.length === 0) {
    return (
      <div className="text-slate-500 text-sm py-8 text-center">
        No incidents match the current filter.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700 text-slate-400 uppercase text-xs tracking-wider">
            <th
              className="text-left py-3 px-2 cursor-pointer hover:text-slate-200"
              onClick={() => toggleSort('date')}
            >
              Date{sortIndicator('date')}
            </th>
            <th className="text-left py-3 px-2">Incident</th>
            <th
              className="text-left py-3 px-2 cursor-pointer hover:text-slate-200"
              onClick={() => toggleSort('airport')}
            >
              Airport{sortIndicator('airport')}
            </th>
            <th className="text-left py-3 px-2">Source</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((inc) => (
            <tr key={inc.id} className="border-b border-slate-800/60 hover:bg-slate-800/40 transition">
              <td className="py-3 px-2 text-slate-300 whitespace-nowrap">{inc.date}</td>
              <td className="py-3 px-2 text-slate-100">{inc.description}</td>
              <td className="py-3 px-2 text-slate-300 font-mono">{inc.airport}</td>
              <td className="py-3 px-2 text-slate-400 text-xs">{inc.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
