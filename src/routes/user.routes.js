import { Router } from "express";
import { changeCurrentPassword, getCurrentUser, getUserChanelProfile, getWatchHistory, loginUser, logoutUser, registerUser, updateAccountDetails, updateUserAvatar, updateUserCoverImage } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { refreshAccessToken } from "../controllers/user.controller.js";
const router = Router();

// Register route with two file uploads: avatar (required), coverImage (optional)
router.post(
  "/register",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "coverImage", maxCount: 1 }
  ]),
  asyncHandler(registerUser)
);

router.route('/login').post(loginUser)

//secure router 
router.route('/logout').post(verifyJWT, logoutUser)

router.route('/refresh-token').post(refreshAccessToken)

router.route('/change-password').post(verifyJWT,changeCurrentPassword)

router.route('/current-user').get(verifyJWT, getCurrentUser)

router.route("/update-account").patch(verifyJWT, updateAccountDetails)

router.route("/avatar").patch(verifyJWT ,upload.single("avatar"), updateUserAvatar)

router.route("/cover_image").patch(verifyJWT, upload.single("coverImage") ,updateUserCoverImage)

router.route("/c/:username").get(verifyJWT, getUserChanelProfile)

router.route("history").get(verifyJWT,getWatchHistory)
export default router;


