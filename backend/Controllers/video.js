

const db = require('../Connection/conn');
const { videos } = require('../Modals/video');
const { users } = require('../Modals/user');
const { eq } = require('drizzle-orm');

// Upload a new video
exports.uploadVideo = async (req, res) => {
    try {
        const { userId, title, description, videoLink, videoType, thumbnail } = req.body;

        // Insert the new video
        const [videoUpload] = await db.insert(videos).values({
            userId,
            title,
            description,
            videoLink,
            videoType,
            thumbnail
        }).returning();

        res.status(201).json({ success: true, videoUpload });
    } catch (error) {
        res.status(500).json({ error: 'Server error in video uploading', details: error.message });
    }
};

// Get all videos with user info
exports.getAllVideo = async (req, res) => {
    console.log("Inside getAllVideo controller");
    try {
        // Join videos with users to get user info
        const allVideos = await db.select({
            ...videos,
            user: {
                channelName: users.channelName,
                profilePic: users.profilePic,
                userName: users.userName,
                createdAt: users.createdAt
            }
        })
        .from(videos)
        .leftJoin(users, eq(videos.userId, users.id));

        res.status(200).json({ success: true, videos: allVideos });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// Get video by ID
exports.getVideoById = async (req, res) => {
    try {
        const { id } = req.params;
        const [video] = await db.select().from(videos).where(eq(videos.id, Number(id))).limit(1);
        if (!video) {
            return res.status(404).json({ error: 'Video not found' });
        }
        res.status(200).json({ success: true, video });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// Get all videos by user ID with user info
exports.getAllVideoByUserID = async (req, res) => {
    try {
        const { userId } = req.params;
        const userVideos = await db.select({
            ...videos,
            user: {
                channelName: users.channelName,
                profilePic: users.profilePic,
                userName: users.userName,
                createdAt: users.createdAt,
                about: users.about
            }
        })
        .from(videos)
        .leftJoin(users, eq(videos.userId, users.id))
        .where(eq(videos.userId, Number(userId)));

        res.status(200).json({ success: true, videos: userVideos });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};