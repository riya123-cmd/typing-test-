import React, { useState } from 'react';
import { Trophy, TrendingUp, Target, Activity, Trash2, Calendar, Clock, AlertCircle } from 'lucide-react';

export default function History({ history = [], onClearHistory, onStartNewTest }) {
  const [showConfirm, setShowConfirm] = useState(false);

  // Compute aggregate summary metrics
  const totalTests = history.length;
  const bestWpm = totalTests > 0 ? Math.max(...history.map(h => h.wpm)) : 0;
  const avgWpm = totalTests > 0 ? Math.round(history.reduce((sum, h) => sum + h.wpm, 0) / totalTests) : 0;
  const bestAccuracy = totalTests > 0 ? Math.max(...history.map(h => h.accuracy)) : 0;

  const handleClear = () => {
    onClearHistory();
    setShowConfirm(false);
  };

  return (
    <div className="history-page-container">
      {/* Header */}
      <div className="page-header">
        <div>
          <h2 className="page-title">Test History & Analytics</h2>
          <p className="page-subtitle">Track your typing progress and performance over time</p>
        </div>

        {totalTests > 0 && (
          <button className="clear-history-btn" onClick={() => setShowConfirm(true)}>
            <Trash2 size={16} />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {/* DASHBOARD SUMMARY CARDS */}
      <div className="dashboard-summary-grid">
        <div className="summary-card glass-panel text-amber-400">
          <div className="summary-icon">
            <Trophy size={24} />
          </div>
          <div className="summary-info">
            <span className="summary-label">Best Speed</span>
            <div className="summary-value">{bestWpm} <span className="text-xs text-slate-400">WPM</span></div>
          </div>
        </div>

        <div className="summary-card glass-panel text-indigo-400">
          <div className="summary-icon">
            <TrendingUp size={24} />
          </div>
          <div className="summary-info">
            <span className="summary-label">Average Speed</span>
            <div className="summary-value">{avgWpm} <span className="text-xs text-slate-400">WPM</span></div>
          </div>
        </div>

        <div className="summary-card glass-panel text-emerald-400">
          <div className="summary-icon">
            <Target size={24} />
          </div>
          <div className="summary-info">
            <span className="summary-label">Best Accuracy</span>
            <div className="summary-value">{bestAccuracy}%</div>
          </div>
        </div>

        <div className="summary-card glass-panel text-purple-400">
          <div className="summary-icon">
            <Activity size={24} />
          </div>
          <div className="summary-info">
            <span className="summary-label">Tests Completed</span>
            <div className="summary-value">{totalTests}</div>
          </div>
        </div>
      </div>

      {/* HISTORY LIST / TABLE */}
      {totalTests === 0 ? (
        <div className="empty-history-card glass-panel">
          <div className="empty-icon-wrapper">
            <Calendar size={40} className="text-indigo-400" />
          </div>
          <h3>Your typing journey starts here.</h3>
          <p>Complete your first typing test to see detailed stats and performance history!</p>
          <button className="action-btn btn-primary mt-4" onClick={onStartNewTest}>
            Take a Test Now
          </button>
        </div>
      ) : (
        <div className="history-table-wrapper glass-panel">
          <table className="history-table">
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>WPM</th>
                <th>Accuracy</th>
                <th>Errors</th>
                <th>Duration</th>
                <th>Difficulty</th>
                <th>Mode</th>
              </tr>
            </thead>
            <tbody>
              {history.map((record) => (
                <tr key={record.id}>
                  <td className="date-cell">
                    <Calendar size={14} className="text-slate-400 inline mr-2" />
                    <span>{record.date}</span>
                    <span className="text-xs text-slate-500 block">{record.timeStr}</span>
                  </td>
                  <td className="font-bold text-indigo-400">{record.wpm} WPM</td>
                  <td className="text-emerald-400 font-semibold">{record.accuracy}%</td>
                  <td className={record.errors > 0 ? "text-rose-400" : "text-slate-400"}>
                    {record.errors} {record.errors === 1 ? 'error' : 'errors'}
                  </td>
                  <td>{record.duration}s</td>
                  <td>
                    <span className={`diff-tag diff-${record.difficulty}`}>
                      {record.difficulty}
                    </span>
                  </td>
                  <td className="capitalize text-slate-400">{record.mode || 'Paragraph'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* CONFIRM CLEAR MODAL */}
      {showConfirm && (
        <div className="modal-backdrop">
          <div className="modal-content glass-panel">
            <div className="flex items-center gap-3 text-rose-400 mb-3">
              <AlertCircle size={24} />
              <h3 className="text-lg font-bold">Clear Test History?</h3>
            </div>
            <p className="text-sm text-slate-300 mb-6">
              This action will permanently delete all your saved test scores and average statistics. This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button className="control-btn btn-secondary" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
              <button className="control-btn btn-danger" onClick={handleClear}>
                Clear History
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
