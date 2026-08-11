import { useReactionTest } from './CalcReaction'
import './ReactionTest.css'

export default function ReactionTest() {
  const { stage, reactionTime, handleClick } = useReactionTest()

  function getMessage() {
    switch (stage) {
      case 'idle':
        return 'Click anywhere to start'
      case 'waiting':
        return 'Wait for green...'
      case 'ready':
        return 'Click now!'
      case 'clicked':
        return `${reactionTime} ms`
      case 'too-soon':
        return 'Too soon! Click to try again'
      default:
        return ''
    }
  }

  return (
    <div className={`reaction-test ${stage}`} onClick={handleClick}>
      <p className="reaction-message">{getMessage()}</p>
    </div>
  )
}