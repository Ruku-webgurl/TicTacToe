import { useEffect, useState } from "react"
import api from "../utils/axios"
import { Link } from "react-router-dom"

const History = () => {

  const [games, setGames] = useState([])

  useEffect(() => {

    const fetchHistory = async () => {

      try {

        const { data } = await api.get("/play/history")

        setGames(data)

      } catch (error) {

        console.log(error)

      }

    }

    fetchHistory()

  }, [])


  return (

    <div className="m-2">
      <h1 className="text-xl mb-5 font-normal text-black"><Link to='/game'> 🢁 Go-Back</Link></h1>

      <h1 className="text-3xl font-bold mb-5 gap-5">

        Game History

      </h1>


      {games.map((game, index) => (

        <div
          key={index}
          className="bg-green-500 text-white p-3 mb-2"
        >

          Winner:

          {game.winner
            ? game.winner.name
            : "Draw"
          }

        </div>

      ))}

    </div>

  )

}

export default History
