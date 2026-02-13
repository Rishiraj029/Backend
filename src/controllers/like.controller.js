import mongoose, {isValidObjectId} from "mongoose"
import {Like} from "../models/like.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"

const toggleVideoLike = asyncHandler(async (req, res) => {
    const { videoId } = req.params;
    const userId = req.user?._id;

    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(400, "Invalid videoId");
    }

    // Check if like exists
    const existingLike = await Like.findOne({ video: videoId, likedBy: userId });

    if (existingLike) {
        // Unlike (remove like)
        await existingLike.deleteOne();
        return res.status(200).json(
            new ApiResponse(200, null, "Video unliked successfully")
        );
    } else {
        // Like (add like)
        await Like.create({ video: videoId, likedBy: userId });
        return res.status(201).json(
            new ApiResponse(201, null, "Video liked successfully")
        );
    }
});

const toggleCommentLike = asyncHandler(async (req, res) => {
    const { commentId } = req.params;
    const userId = req.user?._id;

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
        throw new ApiError(400, "Invalid commentId");
    }

    // Check if like exists
    const existingLike = await Like.findOne({ comment: commentId, likedBy: userId });

    if (existingLike) {
        // Unlike (remove like)
        await existingLike.deleteOne();
        return res.status(200).json(
            new ApiResponse(200, null, "Comment unliked successfully")
        );
    } else {
        // Like (add like)
        await Like.create({ comment: commentId, likedBy: userId });
        return res.status(201).json(
            new ApiResponse(201, null, "Comment liked successfully")
        );
    }
});

const toggleTweetLike = asyncHandler(async (req, res) => {
    const { tweetId } = req.params;
    const userId = req.user?._id;

    if (!mongoose.Types.ObjectId.isValid(tweetId)) {
        throw new ApiError(400, "Invalid tweetId");
    }

    // Check if like exists
    const existingLike = await Like.findOne({ tweet: tweetId, likedBy: userId });

    if (existingLike) {
        // Unlike (remove like)
        await existingLike.deleteOne();
        return res.status(200).json(
            new ApiResponse(200, null, "Tweet unliked successfully")
        );
    } else {
        // Like (add like)
        await Like.create({ tweet: tweetId, likedBy: userId });
        return res.status(201).json(
            new ApiResponse(201, null, "Tweet liked successfully")
        );
    }
});

const getLikedVideos = asyncHandler(async (req, res) => {
    const userId = req.user?._id;

    // Find all Like documents for videos liked by this user
    const likes = await Like.find({ likedBy: userId, video: { $exists: true, $ne: null } }).populate("video");

    // Extract the video objects
    const likedVideos = likes.map(like => like.video).filter(Boolean);

    return res.status(200).json(
        new ApiResponse(200, likedVideos, "Liked videos fetched successfully")
    );
});

export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}