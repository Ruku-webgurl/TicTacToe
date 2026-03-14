import React, { useEffect, useState } from 'react'
import api from '../utils/axios'
import { Link } from 'react-router-dom'

const Leadboard = () => {

  const [leaders, setLeaders] = useState([])

  useEffect(() => {

    const fetchLeaderboard = async () => {

      try {

        const { data } = await api.get("/play/leaderboard")

        setLeaders(data)

      } catch (error) {

        console.log(error)

      }

    }

    fetchLeaderboard()

  }, [])


  const getMedal = (index) => {

    if(index === 0) return "🥇"
    if(index === 1) return "🥈"
    if(index === 2) return "🥉"

    return "🏅"

  }


  return (
  <div>
    <div className=' bg-black p-2 text-white'>
        <Link to='/game'><h1 className='text-2xl'>Game Start ➤➤</h1></Link>
      </div>
    <div className="min-h-screen bg-gradient-to-r from-purple-500 to-blue-500 flex flex-col items-center p-10">
      
      <h1 className="text-4xl font-bold text-white mb-8">

        🏆 Leaderboard

      </h1>


      <div className="w-full max-w-md">

        {leaders.map((player, index) => (

          <div
            key={index}
            className="bg-white rounded-lg shadow-lg p-4 mb-4 flex justify-between items-center hover:scale-105 transition"
          >

            <div className="flex items-center gap-3">

              <span className="text-2xl">

                {getMedal(index)}

              </span>

              <div>

                <p className="font-bold text-lg">

                  {player.username}

                </p>

                <p className="text-gray-500 text-sm">

                  Rank #{index + 1}

                </p>

              </div>

            </div>


            <div className="text-xl font-bold text-blue-600">

              {player.wins} Wins

            </div>


          </div>

        ))}

      </div>


    </div></div>

  )

}

export default Leadboard