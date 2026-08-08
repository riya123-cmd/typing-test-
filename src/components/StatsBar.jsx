import React from 'react';
import { Clock, Zap, Target, AlertTriangle } from 'lucide-react';

export default function StatsBar({ timeLeft, duration, wpm, accuracy, errors, settings }) {
  // Determine timer state color
  let timerClass = 'timer-normal';
  if (timeLeft <= 4) {
    timerClass = 'timer-danger';
  } else if (timeLeft <= 10) {
    timerClass = 'timer-warning';
  }

  return (
    <div className="stats-bar-grid">
      {/* TIME CARD */}
      <div className={`stat-card glass-panel ${timerClass}`}>
        <div className="stat-header">
          <Clock size={16} />
          <span className="stat-label">TIME</span>
        </div>
        <div className="stat-value">{timeLeft}s</div>
        <div className="timer-progress-bar">
          <div
            className="timer-progress-fill"
            style={{ width: `${(timeLeft / duration) * 100}%` }}
          />
        </div>
      </div>

      {/* WPM CARD */}
      {settings.showLiveWpm && (
        <div className="stat-card glass-panel">
          <div className="stat-header">
            <Zap size={16} className="text-indigo-400" />
            <span className="stat-label">WPM</span>
          </div>
          <div className="stat-value text-indigo-400">{wpm}</div>
          <span className="stat-subtext">Words per min</span>
        </div>
      )}

      {/* ACCURACY CARD */}
      {settings.showLiveAccuracy && (
        <div className="stat-card glass-panel">
          <div className="stat-header">
            <Target size={16} className="text-emerald-400" />
            <span className="stat-label">ACCURACY</span>
          </div>
          <div className="stat-value text-emerald-400">{accuracy}%</div>
          <span className="stat-subtext">Precision score</span>
        </div>
      )}

      {/* ERRORS CARD */}
      <div className="stat-card glass-panel">
        <div className="stat-header">
          <AlertTriangle size={16} className={errors > 0 ? "text-rose-400" : "text-slate-400"} />
          <span className="stat-label">ERRORS</span>
        </div>
        <div className={`stat-value ${errors > 0 ? "text-rose-400" : "text-slate-300"}`}>
          {errors}
        </div>
        <span className="stat-subtext">Mistakes typed</span>
      </div>
    </div>
  );
}
