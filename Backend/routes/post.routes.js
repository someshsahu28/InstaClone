const express = require("express")
const postController = require("../controllers/post.contoller")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})
const identifyUser = require("../middleware/auth.middleware")
const postRouter = express.Router()

postRouter.post("/",upload.single("image"),identifyUser,postController.createPostController)

postRouter.get("/",identifyUser,postController.getPostController)

postRouter.get("/details/:postId",identifyUser,postController.getPostDetailsController)

postRouter.post("/like/:postId", identifyUser, postController.likePostController)

postRouter.post("/unlike/:postId", identifyUser, postController.unLikePostController)

postRouter.get("/feed",identifyUser,postController.getFeedController)
module.exports = postRouter
