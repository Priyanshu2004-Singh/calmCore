// server.js
import express from "express"
import 'dotenv/config'; 

//importing Routes
import WelcomeRoute from "./routes/WelcomeRoute.js"
import HeroImageRoute from "./routes/HeroImageRoute.js"
import AIChatRoute from "./routes/AIChatRoute.js"

const app = express();
const PORT = process.env.PORT || 8000;

// Add this middleware to parse JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello, welcome to the API!');
});


//Using Routes
app.use("/api",WelcomeRoute)
app.use("/api",HeroImageRoute)
app.use("/api",AIChatRoute)
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});