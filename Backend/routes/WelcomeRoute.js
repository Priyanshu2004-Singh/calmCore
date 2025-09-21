import express from "express"
import {WelcomePage} from "../Controllers/WelcomeController.js" // or whatever you name your file
const router = express.Router()

router.post("/randomQuote",WelcomePage)



export default router;