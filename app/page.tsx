'use client';

import { useState, useCallback } from 'react';
import Timer from './components/Timer';
import Settings from './components/Settings';
import { useWorkoutConfig } from './hooks/useWorkoutConfig';
import type { TimerStatus } from './hooks/useTimer';

export default function Home() {
  const { config, setConfig, resetConfig, routine } = useWorkoutConfig();
  const [timerStatus, setTimerStatus] = useState<TimerStatus>('idle');

  const handleStatusChange = useCallback((status: TimerStatus) => {
    setTimerStatus(status);
  }, []);

  const totalMinutes = Math.round(routine.totalDurationMs / 60000);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="pt-8 pb-4 text-center">
        <h1 className="text-2xl font-bold text-white">VO₂max 4x4</h1>
        <p className="text-sm text-zinc-500 mt-1">{totalMinutes}-minute interval workout</p>
      </header>

      {/* Settings */}
      <Settings
        config={config}
        onConfigChange={setConfig}
        onResetDefaults={resetConfig}
        disabled={timerStatus !== 'idle'}
        totalDurationMs={routine.totalDurationMs}
      />

      {/* Main Timer */}
      <main className="flex-1">
        <Timer routine={routine} onStatusChange={handleStatusChange} />
      </main>

      {/* Footer */}
      <footer className="pb-8 text-center">
        <p className="text-xs text-zinc-600">
          Tap Start when ready
        </p>
      </footer>
    </div>
  );
}
