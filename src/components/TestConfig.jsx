import React from 'react';
import { Clock, Zap, FileText, Code2, Sparkles, Globe } from 'lucide-react';

export default function TestConfig({ config, setConfig, isTestActive }) {
  const durations = [15, 30, 60, 120];
  const difficulties = [
    { key: 'easy', label: 'Easy' },
    { key: 'medium', label: 'Medium' },
    { key: 'hard', label: 'Hard' }
  ];
  const modes = [
    { key: 'paragraph', label: 'Paragraph', icon: FileText },
    { key: 'randomWords', label: 'Random Words', icon: Sparkles },
    { key: 'code', label: 'Code', icon: Code2 }
  ];

  const updateConfig = (key, value) => {
    if (isTestActive) return;
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className={`config-card glass-panel ${isTestActive ? 'disabled-card' : ''}`}>
      <div className="config-header">
        <h2 className="config-title">Customize your test</h2>
        <div className="lang-badge">
          <Globe size={14} />
          <span>English</span>
        </div>
      </div>

      <div className="config-grid">
        {/* Duration Selection */}
        <div className="config-group">
          <label className="config-label">
            <Clock size={14} />
            <span>Time (Seconds)</span>
          </label>
          <div className="btn-group">
            {durations.map(sec => (
              <button
                key={sec}
                disabled={isTestActive}
                className={`config-btn ${config.duration === sec ? 'active' : ''}`}
                onClick={() => updateConfig('duration', sec)}
              >
                {sec}s
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div className="config-group">
          <label className="config-label">
            <Zap size={14} />
            <span>Difficulty</span>
          </label>
          <div className="btn-group">
            {difficulties.map(diff => (
              <button
                key={diff.key}
                disabled={isTestActive || config.mode === 'code'}
                className={`config-btn ${config.difficulty === diff.key ? 'active' : ''}`}
                onClick={() => updateConfig('difficulty', diff.key)}
              >
                {diff.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mode Selection */}
        <div className="config-group">
          <label className="config-label">
            <FileText size={14} />
            <span>Text Mode</span>
          </label>
          <div className="btn-group">
            {modes.map(m => {
              const Icon = m.icon;
              return (
                <button
                  key={m.key}
                  disabled={isTestActive}
                  className={`config-btn ${config.mode === m.key ? 'active' : ''}`}
                  onClick={() => updateConfig('mode', m.key)}
                >
                  <Icon size={14} />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
