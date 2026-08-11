import { useState, useRef, useCallback } from 'react'

export function useReactionTest() {
  const [stage, setStage] = useState('idle')
  const [reactionTime, setReactionTime] = useState(null)
  const timeoutRef = useRef(null)
  const startTimeRef = useRef(null)

  const startTest = useCallback(() => {
    setStage('waiting')
    setReactionTime(null)

    const delay = Math.random() * (7000 - 3000) + 3000 // 3-7 wamamde

    timeoutRef.current = setTimeout(() => {
      startTimeRef.current = performance.now()
      setStage('ready')
    }, delay)
  }, [])

  const handleClick = useCallback(() => {
    if (stage === 'idle') {
      startTest()
      return
    }

    if (stage === 'waiting') {
      // nametnavi adre daawira
      clearTimeout(timeoutRef.current)
      setStage('too-soon')
      return
    }

    if (stage === 'ready') {
      const endTime = performance.now()
      const timeTaken = Math.round(endTime - startTimeRef.current)
      setReactionTime(timeTaken)
      setStage('clicked')
      return
    }

    if (stage === 'clicked' || stage === 'too-soon') {
      startTest()
    }
  }, [stage, startTest])

  return { stage, reactionTime, handleClick }
}