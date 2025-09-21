import express from "express"
const router = express.Router()
import {randomHeroImage} from "../Controllers/HomeHeroController.js"


router.get("/randomImage",randomHeroImage)


export default router;