// const mongoose = require("mongoose");


// const commentSchema = new mongoose.Schema({
//     user: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'user',
//         required: true
//     },
//     video: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'video',
//         required: true
//     },
//     message: {
//         type: String,
//         required: true
//     }
// }, { timestamps: true })

// module.exports = mongoose.model('comment', commentSchema);


const { pgTable, serial, integer, text, timestamp } = require("drizzle-orm/pg-core");

const comments = pgTable("comments", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull(),    // references users.id
    videoId: integer("video_id").notNull(),  // references videos.id
    message: text("message").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

module.exports = { comments };