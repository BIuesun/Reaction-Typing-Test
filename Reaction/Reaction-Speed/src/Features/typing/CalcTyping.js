import { useState, useEffect, useCallback } from 'react'

export function useTypingTest() {
  const [targetText, setTargetText] = useState('')
  const [userInput, setUserInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [startTime, setStartTime] = useState(null)
  const [wpm, setWpm] = useState(null)
  const [isFinished, setIsFinished] = useState(false)

  const fetchNewQuote = useCallback(async () => {
    setLoading(true)
    setUserInput('')
    setStartTime(null)
    setWpm(null)
    setIsFinished(false)
  try {
    let quote = ''
    let attempts = 0

    while (attempts < 10) {
      const res = await fetch('https://dummyjson.com/quotes/random')
      const data = await res.json()

      if (data.quote.length <= 150 && data.quote.length > 50) {
        quote = data.quote
        break
      }
      attempts++
    }

    setTargetText(quote || "The quick brown fox jumps over the lazy dog.")
  } catch (err) {
    setTargetText("The quick brown fox jumps over the lazy dog.")
  } finally {
    setLoading(false)
  }
  }, [])

  useEffect(() => {
    fetchNewQuote()
  }, [fetchNewQuote])

  function handleChange(value) {
    if (value.length > targetText.length) return

    if (!startTime && value.length > 0) {
      setStartTime(Date.now())
    }

    setUserInput(value)

    if (value === targetText) {
      const endTime = Date.now()
      const timeTakenMinutes = (endTime - startTime) / 1000 / 60
      const wordCount = targetText.trim().split(/\s+/).length
      setWpm(Math.round(wordCount / timeTakenMinutes))
      setIsFinished(true)
    }
  }

  return {
    targetText,
    userInput,
    loading,
    wpm,
    isFinished,
    handleChange,
    fetchNewQuote
  }
}