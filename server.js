const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.use("/users", require("./routes/userRoutes"));
app.use("/projects", require("./routes/projectRoutes"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
