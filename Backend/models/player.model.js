import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Player name is required"],
        trim: true,
    },
    game: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Game",
        required: [true, "Game is required"],
    },
    addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "Added by is required"],
    }
}, {timestamps: true});

export default mongoose.model("Player", playerSchema);