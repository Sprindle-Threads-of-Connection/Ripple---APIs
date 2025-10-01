import express from "express"
import { getPresignedUrl } from "../controllers/s3Controller.js"

const router = express.Router()

router.get("/presigned-url", getPresignedUrl)

export default router