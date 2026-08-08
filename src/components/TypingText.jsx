import React, { useRef, useEffect } from 'react';
import { MousePointerClick, Pause } from 'lucide-react';

export default function TypingText({
  passage,
  userInput,
  onInputChange,
  isPaused,
  isFinished,
  fontSizeClass,
  isFocused,
  setIsFocused,
  inputRef
}) {
  const containerRef = useRef(null);
  const charRefs = useRef([]);

  // Keep references array matching passage length
  charRefs.current = charRefs.current.slice(0, passage.length);

  // Auto scroll to current cursor line when typing
  useEffect(() => {
    const currentIndex = userInput.length;
    const currentEl = charRefs.current[currentIndex];

    if (currentEl && containerRef.current) {
      const container = containerRef.current;
      const elTop = currentEl.offsetTop;
      const elHeight = currentEl.offsetHeight;
      const containerHeight = container.clientHeight;

      // Scroll so current line is positioned nicely near top-center of container
      if (elTop < container.scrollTop || elTop + elHeight > container.scrollTop + containerHeight - 40) {
        container.scrollTo({
          top: elTop - 40,
          behavior: 'smooth'
        });
      }
    }
  }, [userInput, passage]);

  // Focus hidden input on click
  const handleBoxClick = () => {
    if (inputRef.current && !isFinished) {
      inputRef.current.focus();
      setIsFocused(true);
    }
  };

  return (
    <div
      className={`typing-area-container glass-panel ${fontSizeClass} ${!isFocused ? 'unfocused' : ''}`}
      onClick={handleBoxClick}
    >
      {/* Hidden controlled textarea for input capture */}
      <textarea
        ref={inputRef}
        value={userInput}
        onChange={onInputChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        disabled={isFinished || isPaused}
        className="hidden-typing-input"
        autoFocus
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
      />

      {/* Focus Prompt Banner when unfocused */}
      {!isFocused && !isFinished && !isPaused && (
        <div className="focus-overlay">
          <MousePointerClick size={24} className="animate-bounce" />
          <span>Click here or press any key to focus</span>
        </div>
      )}

      {/* Pause Overlay */}
      {isPaused && (
        <div className="pause-overlay">
          <Pause size={32} className="pause-icon" />
          <span>Test Paused</span>
          <p className="pause-sub">Press Esc or Resume to continue</p>
        </div>
      )}

      {/* Render Passage Characters */}
      <div ref={containerRef} className="typing-text-display">
        {passage.split('').map((char, idx) => {
          let charClass = 'char-untyped';
          const typedChar = userInput[idx];

          if (idx < userInput.length) {
            if (typedChar === char) {
              charClass = 'char-correct';
            } else {
              charClass = 'char-incorrect';
            }
          }

          const isCurrent = idx === userInput.length;

          // Render newline gracefully
          if (char === '\n') {
            return (
              <React.Fragment key={idx}>
                <span
                  ref={el => (charRefs.current[idx] = el)}
                  className={`char-item ${charClass} ${isCurrent ? 'char-cursor' : ''} char-newline`}
                >
                  ↵
                </span>
                <br />
              </React.Fragment>
            );
          }

          return (
            <span
              key={idx}
              ref={el => (charRefs.current[idx] = el)}
              className={`char-item ${charClass} ${isCurrent ? 'char-cursor' : ''}`}
            >
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
}
