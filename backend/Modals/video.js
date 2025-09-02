// 

const { pgTable, serial, integer, text, varchar, timestamp } = require("drizzle-orm/pg-core");

const videos = pgTable("videos", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull(), // Foreign key, see note below
    title: text("title").notNull(),
    description: text("description"),
    videoLink: text("video_link").notNull(),
    thumbnail: text("thumbnail").notNull(),
    videoType: varchar("video_type", { length: 50 }).default("All"),
    like: integer("like").default(0),
    dislike: integer("dislike").default(0),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

module.exports = { videos };