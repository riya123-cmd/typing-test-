import React from 'react';
import { RotateCcw, Shuffle, Pause, Play } from 'lucide-react';

export default function TestControls({
  onRestart,
  onNewPassage,
  onTogglePause,
  isPaused,
  isTestStarted,
  isFinished
}) {
  return (
    <div className="test-controls-container">
      <div className="controls-btn-group">
        <button
          className="control-btn btn-restart"
          onClick={onRestart}
          title="Restart Test (Tab)"
        >
          <RotateCcw size={16} />
          <span>Restart Test</span>
        </button>

        <button
          className="control-btn btn-secondary"
          onClick={onNewPassage}
          title="New Passage"
        >
          <Shuffle size={16} />
          <span>New Passage</span>
        </button>

        <button
          className="control-btn btn-secondary"
          onClick={onTogglePause}
          disabled={!isTestStarted || isFinished}
          title="Pause/Resume (Esc)"
        >
          {isPaused ? <Play size={16} /> : <Pause size={16} />}
          <span>{isPaused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>

      <div className="shortcuts-info">
        <span className="shortcut-pill">
          <kbd>Tab</kbd> restart
        </span>
        <span className="shortcut-pill">
          <kbd>Esc</kbd> pause/reset
        </span>
      </div>
    </div>
  );
}
