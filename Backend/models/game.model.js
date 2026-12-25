import mongoose from "mongoose";

const gameSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, "Game name is required"],
        trim: true,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    addedby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    }
}, { timestamps: true });

const Game = mongoose.model("Game", gameSchema);
export default Game; 