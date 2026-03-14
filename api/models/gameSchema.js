import mongoose from "mongoose"

const gameSchema = new mongoose.Schema({

    player1: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    player2: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    winner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    board: {
        type: [String],
        required: true
        // example["x", "o"]
    },

    status: {
        type: String,
        enum: ["playing", "finished"],
        default: "finished"
    }

}, { timestamps: true })


const Game = mongoose.model("Game", gameSchema)

export default Game
