import React from 'react';
import { X, Volume2, VolumeX, Eye, EyeOff, Type, Sun, Moon } from 'lucide-react';

export default function SettingsModal({ settings, setSettings, isOpen, onClose, theme, toggleTheme }) {
  if (!isOpen) return null;

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFontSize = (size) => {
    setSettings(prev => ({ ...prev, fontSize: size }));
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Application Settings</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close settings">
            <X size={20} />
          </button>
        </div>

        <div className="settings-list">
          {/* THEME TOGGLE */}
          <div className="setting-item">
            <div className="setting-label-group">
              {theme === 'dark' ? <Moon size={18} className="text-indigo-400" /> : <Sun size={18} className="text-amber-400" />}
              <div>
                <span className="setting-name">Appearance Mode</span>
                <span className="setting-desc">Switch between dark and light themes</span>
              </div>
            </div>
            <button className="toggle-switch-btn" onClick={toggleTheme}>
              {theme === 'dark' ? 'Dark' : 'Light'}
            </button>
          </div>

          {/* SOUND EFFECTS */}
          <div className="setting-item">
            <div className="setting-label-group">
              {settings.soundEnabled ? <Volume2 size={18} className="text-emerald-400" /> : <VolumeX size={18} className="text-slate-400" />}
              <div>
                <span className="setting-name">Sound Effects</span>
                <span className="setting-desc">Audible key clicks and feedback</span>
              </div>
            </div>
            <button
              className={`toggle-switch-btn ${settings.soundEnabled ? 'active' : ''}`}
              onClick={() => handleToggle('soundEnabled')}
            >
              {settings.soundEnabled ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* SHOW LIVE WPM */}
          <div className="setting-item">
            <div className="setting-label-group">
              {settings.showLiveWpm ? <Eye size={18} className="text-indigo-400" /> : <EyeOff size={18} className="text-slate-400" />}
              <div>
                <span className="setting-name">Show Live WPM</span>
                <span className="setting-desc">Display speed indicator during test</span>
              </div>
            </div>
            <button
              className={`toggle-switch-btn ${settings.showLiveWpm ? 'active' : ''}`}
              onClick={() => handleToggle('showLiveWpm')}
            >
              {settings.showLiveWpm ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* SHOW LIVE ACCURACY */}
          <div className="setting-item">
            <div className="setting-label-group">
              {settings.showLiveAccuracy ? <Eye size={18} className="text-emerald-400" /> : <EyeOff size={18} className="text-slate-400" />}
              <div>
                <span className="setting-name">Show Live Accuracy</span>
                <span className="setting-desc">Display accuracy score during test</span>
              </div>
            </div>
            <button
              className={`toggle-switch-btn ${settings.showLiveAccuracy ? 'active' : ''}`}
              onClick={() => handleToggle('showLiveAccuracy')}
            >
              {settings.showLiveAccuracy ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* FONT SIZE */}
          <div className="setting-item border-none">
            <div className="setting-label-group">
              <Type size={18} className="text-purple-400" />
              <div>
                <span className="setting-name">Text Font Size</span>
                <span className="setting-desc">Adjust size of typing text</span>
              </div>
            </div>
            <div className="btn-group font-size-group">
              {['small', 'medium', 'large'].map((size) => (
                <button
                  key={size}
                  className={`config-btn ${settings.fontSize === size ? 'active' : ''}`}
                  onClick={() => handleFontSize(size)}
                >
                  {size.charAt(0).toUpperCase() + size.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="action-btn btn-primary w-full" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
