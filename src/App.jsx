import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TypingTest from './components/TypingTest';
import History from './components/History';
import About from './components/About';
import SettingsModal from './components/SettingsModal';
import Footer from './components/Footer';

import {
  getStoredSettings,
  saveSettings,
  getStoredHistory,
  clearStoredHistory
} from './utils/typingUtils';

import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('test');
  const [settings, setSettings] = useState(getStoredSettings);
  const [history, setHistory] = useState(getStoredHistory);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Sync dataset theme attribute to html element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    saveSettings(settings);
  }, [settings]);

  const toggleTheme = () => {
    setSettings(prev => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark'
    }));
  };

  const handleClearHistory = () => {
    const updated = clearStoredHistory();
    setHistory(updated);
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={settings.theme}
        toggleTheme={toggleTheme}
        openSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Container */}
      <main className="main-content">
        {/* Render Hero only on Test tab */}
        {activeTab === 'test' && <Hero />}

        {/* Tab content router */}
        {activeTab === 'test' && (
          <TypingTest
            settings={settings}
            onSaveResult={(newHistory) => setHistory(newHistory)}
            onViewHistory={() => setActiveTab('history')}
          />
        )}

        {activeTab === 'history' && (
          <History
            history={history}
            onClearHistory={handleClearHistory}
            onStartNewTest={() => setActiveTab('test')}
          />
        )}

        {activeTab === 'about' && (
          <About onStartTest={() => setActiveTab('test')} />
        )}
      </main>

      {/* Application Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Settings Modal */}
      <SettingsModal
        settings={settings}
        setSettings={setSettings}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={settings.theme}
        toggleTheme={toggleTheme}
      />
    </div>
  );
}
