import React from 'react';
import { Keyboard } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo">
            <Keyboard size={20} className="text-indigo-400" />
            <span>Typing<span className="text-indigo-400">Test</span></span>
          </div>
          <p className="footer-tagline">Practice. Improve. Type faster.</p>
        </div>

        <nav className="footer-links">
          <button onClick={() => setActiveTab('test')}>Test</button>
          <button onClick={() => setActiveTab('history')}>History</button>
          <button onClick={() => setActiveTab('about')}>About</button>
        </nav>

        <div className="footer-copyright">
          <p>© 2026 TypingTest. Built for learning and practice.</p>
        </div>
      </div>
    </footer>
  );
}
