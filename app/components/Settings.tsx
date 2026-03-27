'use client';

import { useState, useCallback } from 'react';
import { type WorkoutConfig, DEFAULT_CONFIG } from '../lib/routine';

interface SettingsProps {
  config: WorkoutConfig;
  onConfigChange: (config: WorkoutConfig) => void;
  onResetDefaults: () => void;
  disabled: boolean;
  totalDurationMs: number;
}

interface StepperRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (value: number) => void;
}

function StepperRow({ label, value, min, max, unit, onChange }: StepperRowProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-zinc-300">{label}</span>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="w-9 h-9 rounded-full bg-zinc-700 hover:bg-zinc-600 disabled:opacity-30
            disabled:hover:bg-zinc-700 text-white font-bold text-lg
            transition-colors active:scale-95 touch-manipulation flex items-center justify-center"
        >
          −
        </button>
        <span className="text-white font-mono text-lg w-12 text-center tabular-nums">
          {value} <span className="text-xs text-zinc-500">{unit}</span>
        </span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="w-9 h-9 rounded-full bg-zinc-700 hover:bg-zinc-600 disabled:opacity-30
            disabled:hover:bg-zinc-700 text-white font-bold text-lg
            transition-colors active:scale-95 touch-manipulation flex items-center justify-center"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function Settings({
  config,
  onConfigChange,
  onResetDefaults,
  disabled,
  totalDurationMs,
}: SettingsProps) {
  const [open, setOpen] = useState(false);

  const handleToggle = useCallback(() => {
    if (!disabled) setOpen((prev) => !prev);
  }, [disabled]);

  const updateField = useCallback(
    (field: keyof WorkoutConfig, value: number) => {
      onConfigChange({ ...config, [field]: value });
    },
    [config, onConfigChange]
  );

  const isDefault =
    config.warmupMin === DEFAULT_CONFIG.warmupMin &&
    config.hardMin === DEFAULT_CONFIG.hardMin &&
    config.easyMin === DEFAULT_CONFIG.easyMin &&
    config.cooldownMin === DEFAULT_CONFIG.cooldownMin &&
    config.reps === DEFAULT_CONFIG.reps;

  const totalMinutes = Math.round(totalDurationMs / 60000);

  return (
    <div className="w-full max-w-md mx-auto px-4">
      {/* Gear toggle button */}
      <button
        onClick={handleToggle}
        disabled={disabled}
        className={`flex items-center gap-2 mx-auto px-3 py-1.5 rounded-full text-sm
          transition-colors touch-manipulation
          ${disabled
            ? 'text-zinc-600 cursor-not-allowed'
            : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
          }
          ${open ? 'bg-zinc-800 text-zinc-200' : ''}
        `}
        aria-label={open ? 'Close settings' : 'Open settings'}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`w-4 h-4 transition-transform ${open ? 'rotate-90' : ''}`}
        >
          <path
            fillRule="evenodd"
            d="M7.84 1.804A1 1 0 0 1 8.82 1h2.36a1 1 0 0 1 .98.804l.331 1.652a6.993 6.993 0 0 1 1.929 1.115l1.598-.54a1 1 0 0 1 1.186.447l1.18 2.044a1 1 0 0 1-.205 1.251l-1.267 1.113a7.047 7.047 0 0 1 0 2.228l1.267 1.113a1 1 0 0 1 .206 1.25l-1.18 2.045a1 1 0 0 1-1.187.447l-1.598-.54a6.993 6.993 0 0 1-1.929 1.115l-.33 1.652a1 1 0 0 1-.98.804H8.82a1 1 0 0 1-.98-.804l-.331-1.652a6.993 6.993 0 0 1-1.929-1.115l-1.598.54a1 1 0 0 1-1.186-.447l-1.18-2.044a1 1 0 0 1 .205-1.251l1.267-1.114a7.05 7.05 0 0 1 0-2.227L1.821 7.773a1 1 0 0 1-.206-1.25l1.18-2.045a1 1 0 0 1 1.187-.447l1.598.54A6.992 6.992 0 0 1 7.51 3.456l.33-1.652ZM10 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            clipRule="evenodd"
          />
        </svg>
        Settings
      </button>

      {/* Collapsible settings panel */}
      {open && !disabled && (
        <div className="mt-3 bg-zinc-900 border border-zinc-700 rounded-2xl p-4">
          <StepperRow
            label="Warmup"
            value={config.warmupMin}
            min={1}
            max={30}
            unit="min"
            onChange={(v) => updateField('warmupMin', v)}
          />
          <StepperRow
            label="Hard interval"
            value={config.hardMin}
            min={1}
            max={10}
            unit="min"
            onChange={(v) => updateField('hardMin', v)}
          />
          <StepperRow
            label="Easy interval"
            value={config.easyMin}
            min={1}
            max={10}
            unit="min"
            onChange={(v) => updateField('easyMin', v)}
          />
          <StepperRow
            label="Cooldown"
            value={config.cooldownMin}
            min={1}
            max={30}
            unit="min"
            onChange={(v) => updateField('cooldownMin', v)}
          />
          <StepperRow
            label="Repetitions"
            value={config.reps}
            min={1}
            max={10}
            unit="x"
            onChange={(v) => updateField('reps', v)}
          />

          {/* Total duration */}
          <div className="mt-3 pt-3 border-t border-zinc-700 flex items-center justify-between">
            <span className="text-sm text-zinc-400">
              Total: <span className="text-white font-semibold">{totalMinutes} min</span>
            </span>
            {!isDefault && (
              <button
                onClick={onResetDefaults}
                className="text-sm text-zinc-400 hover:text-white transition-colors touch-manipulation"
              >
                Restore Defaults
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
