

const db = require('../Connection/conn');
const { comments } = require('../Modals/comment');
const { eq } = require('drizzle-orm');

exports.addComment = async (req, res) => {
    try {
        const { userId, videoId, message } = req.body;

        const [newComment] = await db.insert(comments).values({
            userId,
            videoId,
            message
        }).returning();

        res.status(201).json({ success: true, comment: newComment });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

exports.getCommentByVideoId = async (req, res) => {
    try {
        const { videoId } = req.params;
        const videoComments = await db.select().from(comments).where(eq(comments.videoId, Number(videoId)));

        res.status(200).json({ success: true, comments: videoComments });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
}