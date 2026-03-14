import React from "react"
import { Link, useNavigate } from "react-router-dom"

const Sidebar = ({ onNewGame }) => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("userInfo")
    navigate("/")
  }

  return (
    <aside className="w-64 bg-white shadow-md p-6 h-screen">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">TicTacToe</h2>
        <p className="text-sm text-gray-500">Play vs AI or Friends</p>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={onNewGame}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          New Game
        </button>

        <button
          onClick={() => navigate("/history")}
          className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
        >
         <Link to="/history">History</Link> 
        </button>

        <button
          onClick={() => navigate("/leaderboard")}
          className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-200"
        >
         <Link to="/leadboard">Leaderboard</Link> 
        </button>

        <button
          onClick={handleLogout}
          className="mt-6 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
         <Link to='/'>Logout</Link> 
        </button>
      </div>

    </aside>
  )
}

export default Sidebar
