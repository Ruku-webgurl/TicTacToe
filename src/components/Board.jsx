import { useState } from "react"
import api from '../utils/axios'

const Board = () => {
const [board, setBoard] = useState(Array(9).fill(""))
  const [isX, setIsX] = useState(true)
  const [winner, setWinner] = useState(null)

  const winningPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]

  ]

 const saveGame = async (winnerPlayer, currentBoard) => {

  try {

    const { data } = await api.post(
      "/play",  
      {
        winner: winnerPlayer,
        board: currentBoard
      }
    )

    console.log(data)

  } catch (error) {

    console.log(error.response?.data)

  }

}




  const checkWinner = (newBoard) => {

  for(let pattern of winningPatterns){

    const [a,b,c] = pattern

    if(
      newBoard[a] &&
      newBoard[a] === newBoard[b] &&
      newBoard[a] === newBoard[c]
    ){

    setWinner(newBoard[a])

    saveGame(newBoard[a], newBoard)

      return

    }

  }

  if(!newBoard.includes("")){

    setWinner("Draw")

    saveGame("Draw", newBoard)

  }

}



  const handleClick = (index) => {

    if(board[index] || winner) return

    const newBoard = [...board]

    newBoard[index] = isX ? "X" : "O"

    setBoard(newBoard)

    setIsX(!isX)

    checkWinner(newBoard)

  }


  const resetGame = () => {

    setBoard(Array(9).fill(""))
    setWinner(null)
    setIsX(true)

  }

 


  return (
    <div className="flex flex-col items-center">
         <h1 className="text-3xl font-bold mb-4">

        {winner
          ? winner === "Draw"
            ? "Game Draw"
            : `${winner} Wins`
          : `Turn: ${isX ? "X" : "O"}`
        }
        </h1>
        <div className="grid grid-cols-3 gap-2">

        {board.map((cell, index) => (

          <button
            key={index}
            onClick={() => handleClick(index)}
            className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 
text-white text-4xl font-bold rounded-lg shadow-lg hover:scale-105"

          >

            {cell}

          </button>

        ))}

      </div>


      <button
        onClick={resetGame}
        className="mt-4 bg-red-500 text-white px-4 py-2"
      >

        Restart

      </button>


    </div>


    
  )
}

export default Board