const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    title: String,
    description: String,
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    supervisorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    status: {
        type: String,
        enum: ["proposed", "completed"],
        default: "proposed"
    }
});

module.exports = mongoose.model("Project", projectSchema);
