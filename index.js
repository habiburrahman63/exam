const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const express = require("express");

const mongoose = require("mongoose");
const { registrationController, getProfile } = require("./controllers/authControllers");

const app = express();


mongoose.connect("mongodb+srv://exam:7khOvSG2vyK8sAAo@cluster0.giyzaxu.mongodb.net/exam?appName=Cluster0")
    .then(() => {
        console.log("Database Connected");
    })




app.use(express.json())
app.post('/registration', registrationController)
app.get('/get', getProfile)

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
