import React, { useState } from 'react'
import Board from '../components/Board'
import Sidebar from './Sidebar'

const Game = () => {
  const [resetKey, setResetKey] = useState(0)

  const handleNewGame = () => setResetKey(k => k + 1)

  return (
    <div className="flex h-screen">
      <div className="flex-1 flex justify-center items-center">
        <Board resetKey={resetKey} />
      </div>
      <Sidebar onNewGame={handleNewGame} />
    </div>
  )
}

export default Game