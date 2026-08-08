import React from 'react';
import PerformanceChart from './PerformanceChart';
import { getPerformanceFeedback } from '../utils/typingUtils';
import { RotateCcw, Plus, History as HistoryIcon, Award, CheckCircle2, XCircle, Type, Clock, AlertTriangle } from 'lucide-react';

export default function ResultScreen({ result, telemetry, onTryAgain, onNewTest, onViewHistory }) {
  if (!result) return null;

  const feedback = getPerformanceFeedback(result.wpm, result.accuracy);

  return (
    <div className="result-screen-container glass-panel">
      {/* Header Banner */}
      <div className="result-header">
        <div className="completion-badge">
          <span>{feedback.emoji}</span>
          <span>{feedback.tier}</span>
        </div>
        <h2 className="result-title">Test Complete 🎉</h2>
        <p className="result-feedback" style={{ color: feedback.color }}>
          {feedback.message}
        </p>
      </div>

      {/* Main Score Hero */}
      <div className="result-hero-card">
        <div className="hero-wpm">
          <span className="wpm-number">{result.wpm}</span>
          <span className="wpm-label">WPM</span>
        </div>
        <div className="hero-accuracy">
          <span className="acc-number">{result.accuracy}%</span>
          <span className="acc-label">Accuracy</span>
        </div>
      </div>

      {/* Detailed Stats Cards */}
      <div className="result-stats-grid">
        <div className="result-stat-box">
          <div className="stat-box-title">
            <CheckCircle2 size={16} className="text-emerald-400" />
            <span>Correct Chars</span>
          </div>
          <div className="stat-box-val text-emerald-400">{result.correctChars}</div>
        </div>

        <div className="result-stat-box">
          <div className="stat-box-title">
            <XCircle size={16} className="text-rose-400" />
            <span>Incorrect Chars</span>
          </div>
          <div className="stat-box-val text-rose-400">{result.incorrectChars}</div>
        </div>

        <div className="result-stat-box">
          <div className="stat-box-title">
            <Type size={16} className="text-indigo-400" />
            <span>Words Typed</span>
          </div>
          <div className="stat-box-val text-indigo-400">{result.wordsTyped}</div>
        </div>

        <div className="result-stat-box">
          <div className="stat-box-title">
            <Clock size={16} className="text-amber-400" />
            <span>Duration</span>
          </div>
          <div className="stat-box-val text-amber-400">{result.duration}s</div>
        </div>

        <div className="result-stat-box">
          <div className="stat-box-title">
            <AlertTriangle size={16} className="text-purple-400" />
            <span>Errors</span>
          </div>
          <div className="stat-box-val text-purple-400">{result.errors}</div>
        </div>

        <div className="result-stat-box">
          <div className="stat-box-title">
            <Award size={16} className="text-cyan-400" />
            <span>Difficulty</span>
          </div>
          <div className="stat-box-val text-cyan-400 capitalize">{result.difficulty}</div>
        </div>
      </div>

      {/* Speed Over Time Chart */}
      <div className="my-6">
        <PerformanceChart telemetry={telemetry} />
      </div>

      {/* Result Action Buttons */}
      <div className="result-actions">
        <button className="action-btn btn-primary" onClick={onTryAgain}>
          <RotateCcw size={18} />
          <span>Try Again</span>
        </button>

        <button className="action-btn btn-secondary" onClick={onNewTest}>
          <Plus size={18} />
          <span>New Test</span>
        </button>

        <button className="action-btn btn-outline" onClick={onViewHistory}>
          <HistoryIcon size={18} />
          <span>View History</span>
        </button>
      </div>
    </div>
  );
}
