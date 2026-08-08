import React, { useState, useEffect, useRef, useCallback } from 'react';
import TestConfig from './TestConfig';
import StatsBar from './StatsBar';
import TypingText from './TypingText';
import TestControls from './TestControls';
import ResultScreen from './ResultScreen';
import { getRandomPassage } from '../data/passages';
import { calculateWPM, calculateAccuracy, saveTestResult } from '../utils/typingUtils';
import { sounds } from '../utils/soundUtils';

export default function TypingTest({ settings, onSaveResult, onViewHistory }) {
  // Config state
  const [config, setConfig] = useState({
    duration: 60,
    difficulty: 'medium',
    mode: 'paragraph'
  });

  // Test state
  const [passage, setPassage] = useState('');
  const [userInput, setUserInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isFocused, setIsFocused] = useState(true);

  // Live telemetry for graph
  const [telemetry, setTelemetry] = useState([]);
  const [finalResult, setFinalResult] = useState(null);

  // Stats calculation states
  const [correctChars, setCorrectChars] = useState(0);
  const [incorrectChars, setIncorrectChars] = useState(0);
  const [totalTypedChars, setTotalTypedChars] = useState(0);
  const [errors, setErrors] = useState(0);

  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  // Initialize or reset passage
  const initializePassage = useCallback(() => {
    const text = getRandomPassage(config.mode, config.difficulty);
    setPassage(text);
    setUserInput('');
    setTimeLeft(config.duration);
    setIsTestStarted(false);
    setIsPaused(false);
    setIsFinished(false);
    setTelemetry([]);
    setFinalResult(null);
    setCorrectChars(0);
    setIncorrectChars(0);
    setTotalTypedChars(0);
    setErrors(0);

    if (timerRef.current) clearInterval(timerRef.current);
    if (inputRef.current) inputRef.current.focus();
  }, [config]);

  useEffect(() => {
    initializePassage();
  }, [config, initializePassage]);

  // Finish test handler
  const finishTest = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsTestStarted(false);
    setIsFinished(true);

    const elapsedSeconds = config.duration - timeLeft || config.duration;
    const finalWpm = calculateWPM(correctChars, elapsedSeconds);
    const finalAccuracy = calculateAccuracy(correctChars, totalTypedChars);
    const wordsTyped = Math.round(correctChars / 5);

    const result = {
      wpm: finalWpm,
      accuracy: finalAccuracy,
      errors: errors,
      correctChars: correctChars,
      incorrectChars: incorrectChars,
      wordsTyped: wordsTyped,
      duration: config.duration,
      difficulty: config.difficulty,
      mode: config.mode
    };

    setFinalResult(result);
    sounds.playCompletionSound(settings.soundEnabled);
    const updatedHistory = saveTestResult(result);
    onSaveResult(updatedHistory);
  }, [config, timeLeft, correctChars, totalTypedChars, errors, incorrectChars, settings.soundEnabled, onSaveResult]);

  // Countdown Timer tick effect
  useEffect(() => {
    if (isTestStarted && !isPaused && !isFinished) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            finishTest();
            return 0;
          }

          const currentElapsed = config.duration - (prev - 1);
          const currentWpm = calculateWPM(correctChars, currentElapsed);
          const currentAccuracy = calculateAccuracy(correctChars, totalTypedChars);

          setTelemetry(t => [
            ...t,
            { time: currentElapsed, wpm: currentWpm, accuracy: currentAccuracy, errors: errors }
          ]);

          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTestStarted, isPaused, isFinished, config.duration, correctChars, totalTypedChars, errors, finishTest]);

  // Handle Keystroke Input
  const handleInputChange = (e) => {
    if (isFinished || isPaused) return;

    const val = e.target.value;

    // Start timer on first character typed
    if (!isTestStarted && val.length > 0) {
      setIsTestStarted(true);
      startTimeRef.current = Date.now();
    }

    // Sound effect trigger
    if (val.length > userInput.length) {
      // Character added
      const addedCharIndex = val.length - 1;
      const targetChar = passage[addedCharIndex];
      const typedChar = val[addedCharIndex];

      if (typedChar === targetChar) {
        sounds.playKeyClick(settings.soundEnabled);
      } else {
        sounds.playErrorSound(settings.soundEnabled);
      }
    } else {
      // Backspacing
      sounds.playKeyClick(settings.soundEnabled);
    }

    setUserInput(val);

    // Calculate dynamic character states
    let correctCount = 0;
    let incorrectCount = 0;
    let errCount = 0;

    for (let i = 0; i < val.length; i++) {
      if (val[i] === passage[i]) {
        correctCount++;
      } else {
        incorrectCount++;
        errCount++;
      }
    }

    setCorrectChars(correctCount);
    setIncorrectChars(incorrectCount);
    setTotalTypedChars(val.length);
    setErrors(errCount);

    // If passage completely typed
    if (val.length >= passage.length) {
      finishTest();
    }
  };

  // Toggle Pause
  const togglePause = () => {
    if (!isTestStarted || isFinished) return;
    setIsPaused(!isPaused);
  };

  // Global Keyboard shortcuts (Tab to restart, Esc to reset/pause)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        initializePassage();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (isTestStarted && !isFinished) {
          togglePause();
        } else {
          initializePassage();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [initializePassage, isTestStarted, isFinished, isPaused]);

  // Derived values for live stats bar
  const elapsed = config.duration - timeLeft;
  const currentWpm = calculateWPM(correctChars, elapsed);
  const currentAccuracy = calculateAccuracy(correctChars, totalTypedChars);

  return (
    <div className="typing-test-wrapper">
      {/* If test finished, display result screen */}
      {isFinished && finalResult ? (
        <ResultScreen
          result={finalResult}
          telemetry={telemetry}
          onTryAgain={initializePassage}
          onNewTest={initializePassage}
          onViewHistory={onViewHistory}
        />
      ) : (
        <>
          {/* Configuration Card */}
          <TestConfig
            config={config}
            setConfig={setConfig}
            isTestActive={isTestStarted}
          />

          {/* Top Live Statistics Bar */}
          <StatsBar
            timeLeft={timeLeft}
            duration={config.duration}
            wpm={currentWpm}
            accuracy={currentAccuracy}
            errors={errors}
            settings={settings}
          />

          {/* Typing Area Component */}
          <TypingText
            passage={passage}
            userInput={userInput}
            onInputChange={handleInputChange}
            isPaused={isPaused}
            isFinished={isFinished}
            fontSizeClass={`font-size-${settings.fontSize}`}
            isFocused={isFocused}
            setIsFocused={setIsFocused}
            inputRef={inputRef}
          />

          {/* Action Controls & Shortcuts */}
          <TestControls
            onRestart={initializePassage}
            onNewPassage={initializePassage}
            onTogglePause={togglePause}
            isPaused={isPaused}
            isTestStarted={isTestStarted}
            isFinished={isFinished}
          />
        </>
      )}
    </div>
  );
}
