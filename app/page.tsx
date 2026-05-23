"use client";

import { useState } from 'react';
import { statsData, incidents, timelineEvents } from '@/lib/data';
import StatCard from '@/lib/components/StatCard';
import IncidentTable from '@/lib/components/IncidentTable';
import TimelinePanel from '@/lib/components/TimelinePanel';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'current' | 'timeline'>('current');

  const [filterAirport, setFilterAirport] = useState<string>('all');

  const filteredIncidents = filterAirport === 'all'
    ? incidents
    : incidents.filter(i => i.airport === filterAirport);

  const airports = [...new Set(incidents.map(i => i.airport))];

  return (
    <main className="min-h-screen bg-slate-850 text-slate-100 p-4 md:p-6 font-sans">
      {/* Header */}
      <header className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-rose-400 tracking-tight">
            Ebola Airborne Watch
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Real-time tracker: U.S. travel restrictions &amp; screening operations
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Active monitoring
          </span>
          <span>Updated 23 May 2026 08:21 ET</span>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="flex gap-1 mb-6 bg-slate-900/60 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('current')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition ${
            activeTab === 'current'
              ? 'bg-rose-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Current Status
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition ${
            activeTab === 'timeline'
              ? 'bg-rose-600 text-white shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Timeline &amp; Events
        </button>
      </div>

      {activeTab === 'current' && (
        <>
          {/* Stat Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statsData.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>

          {/* Secondary Section: Incident Table + Filter */}
          <section className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 md:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
              <h2 className="text-lg font-semibold text-slate-200">
                Reported Incidents &amp; Diversions
              </h2>
              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-400">Filter by airport:</label>
                <select
                  value={filterAirport}
                  onChange={(e) => setFilterAirport(e.target.value)}
                  className="bg-slate-800 text-slate-200 text-sm border border-slate-700 rounded-md px-3 py-1.5 outline-none focus:ring-2 focus:ring-rose-500"
                >
                  <option value="all">All airports</option>
                  {airports.map((apt) => (
                    <option key={apt} value={apt}>{apt}</option>
                  ))}
                </select>
              </div>
            </div>
            <IncidentTable incidents={filteredIncidents} />
          </section>
        </>
      )}

      {activeTab === 'timeline' && (
        <section className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 md:p-6">
          <h2 className="text-lg font-semibold text-slate-200 mb-4">
            Key Events Timeline
          </h2>
          <TimelinePanel events={timelineEvents} />
        </section>
      )}
    </main>
  );
}
// hmm
// nudge
