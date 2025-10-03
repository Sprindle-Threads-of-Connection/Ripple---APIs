import express from "express"
import { commentRipple, createRipple, getComments, getRipple, getUserRipples, likeRipple } from "../controllers/rippleController.js";

const router = express.Router()

router.post("/", createRipple)
router.get("/", getRipple)
router.get("/me", getUserRipples)
router.post("/like", likeRipple)
router.post("/comment", commentRipple)
router.get("/getAllComments", getComments)

export default router;