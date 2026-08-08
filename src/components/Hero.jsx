import React from 'react';
import { Zap, Target, BarChart3 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-glow-bg" />
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-pulse" />
          <Zap size={14} className="badge-icon" />
          <span>Improve your typing speed</span>
        </div>

        <h1 className="hero-title">
          Test Your <span className="gradient-text">Typing Speed</span>
        </h1>

        <p className="hero-subtitle">
          Measure your speed, accuracy, and consistency with a fast and simple typing test.
        </p>

        <div className="feature-badges">
          <div className="feature-badge">
            <Zap size={16} className="feature-icon text-amber-400" />
            <span>Real-time WPM</span>
          </div>
          <div className="feature-badge">
            <Target size={16} className="feature-icon text-emerald-400" />
            <span>Accuracy tracking</span>
          </div>
          <div className="feature-badge">
            <BarChart3 size={16} className="feature-icon text-indigo-400" />
            <span>Detailed statistics</span>
          </div>
        </div>
      </div>
    </section>
  );
}
