import React from 'react';
import { Zap, Target, Flame, Lightbulb, Keyboard, ShieldCheck } from 'lucide-react';

export default function About({ onStartTest }) {
  return (
    <div className="about-section-container">
      {/* Main Hero Header */}
      <div className="about-hero glass-panel">
        <div className="about-badge">
          <Keyboard size={16} />
          <span>About TypingTest</span>
        </div>
        <h2 className="about-title">Why TypingTest?</h2>
        <p className="about-description">
          TypingTest helps users measure and improve their typing speed, accuracy, and consistency through short interactive tests. Whether you are preparing for coding, academic work, or professional productivity, touch typing accelerates your workflow.
        </p>
      </div>

      {/* THREE CARDS: SPEED, ACCURACY, CONSISTENCY */}
      <div className="about-cards-grid">
        <div className="about-card glass-panel">
          <div className="about-card-icon bg-indigo-500/20 text-indigo-400">
            <Zap size={28} />
          </div>
          <h3>Typing Speed</h3>
          <p>
            Build muscle memory so your fingers effortlessly match your train of thought. Practice with varied passages to increase your net WPM score over time.
          </p>
        </div>

        <div className="about-card glass-panel">
          <div className="about-card-icon bg-emerald-500/20 text-emerald-400">
            <Target size={28} />
          </div>
          <h3>High Accuracy</h3>
          <p>
            Speed without precision leads to costly backspacing and typos. Focus on maintaining 95%+ accuracy before pushing for rapid keystrokes.
          </p>
        </div>

        <div className="about-card glass-panel">
          <div className="about-card-icon bg-purple-500/20 text-purple-400">
            <Flame size={28} />
          </div>
          <h3>Rhythmic Consistency</h3>
          <p>
            Maintain a steady cadence without long pauses between words. Smooth typing rhythm minimizes finger fatigue and boosts endurance.
          </p>
        </div>
      </div>

      {/* PRO TIPS SECTION */}
      <div className="pro-tips-card glass-panel">
        <div className="tips-header">
          <Lightbulb size={24} className="text-amber-400" />
          <h3>Pro Tips for Touch Typing Success</h3>
        </div>
        <div className="tips-grid">
          <div className="tip-item">
            <ShieldCheck size={18} className="text-emerald-400 shrink-0" />
            <span><strong>Home Row Position:</strong> Rest your fingers lightly on F and J keys (feel the tactile bumps).</span>
          </div>
          <div className="tip-item">
            <ShieldCheck size={18} className="text-emerald-400 shrink-0" />
            <span><strong>Don't Look at the Keyboard:</strong> Keep your eyes fixed on the screen text display to train intuitive muscle memory.</span>
          </div>
          <div className="tip-item">
            <ShieldCheck size={18} className="text-emerald-400 shrink-0" />
            <span><strong>Postural Ergonomics:</strong> Keep your back straight, feet flat, and elbows at a relaxed 90-degree angle.</span>
          </div>
          <div className="tip-item">
            <ShieldCheck size={18} className="text-emerald-400 shrink-0" />
            <span><strong>Daily Practice:</strong> Just 10 minutes of daily typing tests delivers noticeable gains within two weeks.</span>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button className="action-btn btn-primary" onClick={onStartTest}>
            <Zap size={18} />
            <span>Start Practicing Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
