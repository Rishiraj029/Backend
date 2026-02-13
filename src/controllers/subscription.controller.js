import mongoose, {isValidObjectId} from "mongoose"
import {User} from "../models/user.model.js"
import { Subscription } from "../models/subscription.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"



const toggleSubscription = asyncHandler(async (req, res) => {
    const { channelId } = req.params;
    const userId = req.user?._id;

    if (!mongoose.Types.ObjectId.isValid(channelId)) {
        throw new ApiError(400, "Invalid channelId");
    }
    if (userId.toString() === channelId.toString()) {
        throw new ApiError(400, "You cannot subscribe to yourself");
    }

    const existing = await Subscription.findOne({ subscriber: userId, channel: channelId });
    if (existing) {
        await existing.deleteOne();
        return res.status(200).json(
            new ApiResponse(200, null, "Unsubscribed from channel successfully")
        );
    } else {
        await Subscription.create({ subscriber: userId, channel: channelId });
        return res.status(201).json(
            new ApiResponse(201, null, "Subscribed to channel successfully")
        );
    }
});


// controller to return subscriber list of a channel
const getUserChannelSubscribers = asyncHandler(async (req, res) => {
    const { channelId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(channelId)) {
        throw new ApiError(400, "Invalid channelId");
    }
    const subscribers = await Subscription.find({ channel: channelId }).populate("subscriber");
    return res.status(200).json(
        new ApiResponse(200, subscribers.map(s => s.subscriber), "Channel subscribers fetched successfully")
    );
});


// controller to return channel list to which user has subscribed
const getSubscribedChannels = asyncHandler(async (req, res) => {
    const { subscriberId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(subscriberId)) {
        throw new ApiError(400, "Invalid subscriberId");
    }
    const channels = await Subscription.find({ subscriber: subscriberId }).populate("channel");
    return res.status(200).json(
        new ApiResponse(200, channels.map(s => s.channel), "Subscribed channels fetched successfully")
    );
});

export {
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
}