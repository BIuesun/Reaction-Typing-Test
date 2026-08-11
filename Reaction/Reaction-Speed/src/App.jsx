import { useState } from 'react'
import './App.css'
import { Keyboard, Zap } from 'lucide-react'
import TypingTest from './Features/typing/TypingTest'
import ReactionTest from './Features/reaction/ReactionTest'

function App() {
  const [currentView, setCurrentView] = useState('typing')

  return (
    <>
      <div className='header'>
        <div className='TitleGroup' onClick={() => setCurrentView('typing')}>
          <Keyboard id='KeyIcon' size={48} />
          <p id='SpeedTitle'>SwiftKeys</p>
        </div>

        <div className='zap-group' onClick={() => setCurrentView('reaction')}>
          <span className='zap-label'>Reaction Speed Test</span>
          <Zap id='ZapIcon' size={48} />
        </div>
      </div>

      {currentView === 'typing' && <TypingTest />}
      {currentView === 'reaction' && <ReactionTest />}
    </>
  )
}

export default App