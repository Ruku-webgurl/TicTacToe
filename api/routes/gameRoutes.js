import express from 'express'
import gameSchema from '../models/gameSchema.js'
import {protect } from '../middlewares/authHandler.js'


const router = express.Router()

router.post('/', protect, async (req, res) => {
     try {

        const { player2, winner, board } = req.body
        console.log(req.body)

        const game = await gameSchema.create({

            player1: req.user.id,
            player2,
            winner,
            board

        })

        res.status(201).json({
            success: true,
            game
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })

    }

})

// GET /api/games/history

router.get("/history", protect, async (req, res) => {
  try{
        // Fetch and populate games, then filter to support legacy records
        const allGames = await gameSchema.find()
          .populate("player1", "username")
          .populate("player2", "username")
          .populate("winner", "username")

        const games = allGames.filter(game => {
          const p1 = game.player1
          const p2 = game.player2

          const matchesPlayer = (playerField) => {
            if (!playerField) return false
            if (playerField._id) return playerField._id.toString() === req.user.id
            if (typeof playerField === 'string') return playerField === req.user.id
            return false
          }

          return matchesPlayer(p1) || matchesPlayer(p2)
        })

        res.json(games)
        .populate("player1", "username")
        .populate("player2", "username")
        .populate("winner", "username")

        res.json(games)

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }

})


router.get("/leaderboard", async (req, res) => {

  try {

    const leaderboard = await gameSchema.aggregate([

      
      {
        $match: {
          winner: { $ne: null }
        }
      },

   
      {
        $group: {
          _id: "$winner",
          wins: { $sum: 1 }
        }
      },

      {
        $lookup: {
          from: "users",          
          localField: "_id",      
          foreignField: "_id",
          as: "user"
        }
      },

     
      {
        $unwind: "$user"
      },

     
      {
        $project: {
          _id: 0,
          userId: "$user._id",
          username: "$user.username",
          email: "$user.email",
          wins: 1
        }
      },

      {
        $sort: { wins: -1 }
      }

    ])

    res.json(leaderboard)

  } catch (error) {

    res.status(500).json({
      message: error.message
    })

  }

})





export default router