import React, { useState } from 'react';
import { Sun, Moon, Settings, Menu, X, Keyboard, History as HistoryIcon, Info, Play } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, theme, toggleTheme, openSettings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky-navbar">
      <div className="nav-container">
        {/* Brand Logo */}
        <div className="nav-brand" onClick={() => handleNavClick('test')} role="button" tabIndex={0}>
          <div className="logo-icon-wrapper">
            <Keyboard className="logo-icon" size={22} />
          </div>
          <span className="logo-text">
            Typing<span className="logo-accent">Test</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <button
            className={`nav-link ${activeTab === 'test' ? 'active' : ''}`}
            onClick={() => handleNavClick('test')}
          >
            <Play size={16} />
            <span>Test</span>
          </button>
          <button
            className={`nav-link ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => handleNavClick('history')}
          >
            <HistoryIcon size={16} />
            <span>History</span>
          </button>
          <button
            className={`nav-link ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => handleNavClick('about')}
          >
            <Info size={16} />
            <span>About</span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="nav-actions">
          <button
            className="icon-btn theme-toggle"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-indigo-600" />}
          </button>

          <button
            className="icon-btn settings-btn"
            onClick={openSettings}
            title="Settings"
            aria-label="Open settings"
          >
            <Settings size={20} />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <button
            className={`mobile-nav-link ${activeTab === 'test' ? 'active' : ''}`}
            onClick={() => handleNavClick('test')}
          >
            <Play size={18} />
            <span>Typing Test</span>
          </button>
          <button
            className={`mobile-nav-link ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => handleNavClick('history')}
          >
            <HistoryIcon size={18} />
            <span>Test History</span>
          </button>
          <button
            className={`mobile-nav-link ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => handleNavClick('about')}
          >
            <Info size={18} />
            <span>About</span>
          </button>
        </div>
      )}
    </header>
  );
}
