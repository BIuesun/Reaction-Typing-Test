import { useRef } from 'react'
import { useTypingTest } from './CalcTyping'
import './TypingTest.css'

export default function TypingTest() {
  const {
    targetText,
    userInput,
    loading,
    wpm,
    isFinished,
    handleChange,
    fetchNewQuote
  } = useTypingTest()

  const inputRef = useRef(null)

  function focusInput() {
    inputRef.current.focus()
  }

  if (loading) {
    return <div className="typing-test">Loading quote...</div>
  }

  return (
    <div className="typing-test" onClick={focusInput}>
      {isFinished ? (
        <div className="results">
          <p className="wpm-display">{wmp} WPM</p> {/* {wmp} */}
          
          <button className="new-quote-btn" onClick={fetchNewQuote}>
            Try Another
          </button>
        </div>
      ) : (
        <>
          <div className="text-display">
            {targetText.split('').map((char, i) => {
              let className = 'char-pending'
              if (i < userInput.length) {
                className = userInput[i] === char ? 'char-correct' : 'char-incorrect'
              }
              return <span key={i} className={className}>{char}</span>
            })}
          </div>

          <textarea
            ref={inputRef}
            className="typing-input"
            value={userInput}
            onChange={(e) => handleChange(e.target.value)}
            autoFocus
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            autoComplete="off"
          />

          <button className="new-quote-btn" onClick={fetchNewQuote}>
            New Quote
          </button>
        </>
      )}
    </div>
  )
}
