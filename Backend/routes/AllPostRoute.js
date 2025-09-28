import express from "express"
const router = express.Router()
import {fetchAllPost} from "../Controllers/AllPostController.js"


router.get("/fetchAllPost",fetchAllPost);


export default router;