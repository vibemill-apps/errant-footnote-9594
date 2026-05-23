export interface Stat {
  label: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  detail?: string;
}

export interface Incident {
  id: string;
  date: string;
  description: string;
  airport: string;
  source: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

export const statsData: Stat[] = [
  {
    label: 'Designated Entry Airports',
    value: '1',
    detail: 'Washington Dulles (IAD)',
    change: 'Expanded from 0',
    changeType: 'up'
  },
  {
    label: 'Affected Countries',
    value: '3',
    detail: 'DR Congo, Uganda, South Sudan',
    change: 'Under watch',
    changeType: 'neutral'
  },
  {
    label: 'Reported Diversions',
    value: '2',
    detail: '1 to Canada, 1 rerouted',
    change: '+1 this week',
    changeType: 'up'
  },
  {
    label: 'Screening Status',
    value: 'Active',
    detail: 'Thermal + symptom check',
    change: '24/7 operations',
    changeType: 'neutral'
  }
];

export const incidents: Incident[] = [
  {
    id: 'inc-1',
    date: '21 May 2026',
    description: 'Air France flight AF378 (Paris→Detroit) diverted to Montreal after a passenger from DR Congo boarded in error. CBP says passenger should not have boarded due to entry restrictions.',
    airport: 'YUL',
    source: 'NBC News / BBC'
  },
  {
    id: 'inc-2',
    date: '22 May 2026',
    description: 'Passenger Michal Ruprecht, traveling from Uganda to Michigan, was informed at Entebbe airport that he must fly into Washington Dulles instead.',
    airport: 'IAD',
    source: 'NPR'
  },
  {
    id: 'inc-3',
    date: '23 May 2026',
    description: 'DHS confirms all U.S.-bound passengers from affected countries must enter via Washington Dulles. Health screening includes thermal cameras and symptom questionnaire.',
    airport: 'IAD',
    source: 'DHS / NPR'
  },
  {
    id: 'inc-4',
    date: '23 May 2026',
    description: 'Protesters in DR Congo set fire to a medical center over burial practices of a suspected Ebola victim.',
    airport: 'N/A',
    source: 'NBC News'
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    date: '20 May 2026',
    title: 'Travel restrictions announced',
    description: 'U.S. government announces travel restrictions for passengers from DR Congo, Uganda, and South Sudan. All flights must land at one designated airport.'
  },
  {
    date: '21 May 2026',
    title: 'First diversion incident',
    description: 'Air France flight diverted to Montreal after a passenger from DR Congo boards in error. CBP confirms entry restriction violation.'
  },
  {
    date: '22 May 2026',
    title: 'Dulles becomes sole entry point',
    description: 'Washington Dulles International Airport (IAD) designated as the single U.S. airport for all passengers from Ebola-affected countries.'
  },
  {
    date: '23 May 2026',
    title: 'Screening operations begin',
    description: 'Thermal cameras and health screening checkpoints operational at Dulles. NBC News reports on the new policy.'
  },
  {
    date: '23 May 2026',
    title: 'Protests in DR Congo',
    description: 'Medical center set on fire amid anger over Ebola victim burial protocols.'
  }
];
// works
