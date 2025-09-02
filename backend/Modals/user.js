const { pgTable, varchar, serial, text, timestamp } = require("drizzle-orm/pg-core");

const users = pgTable("users", {
    id: serial("id").primaryKey(),
    channelName: text("channel_name").notNull(),
    userName: text("user_name").notNull().unique(),
    password: text("password").notNull(),
    email: varchar("email"), // <-- new column
    about: text("about"),
    profilePic: text("profile_pic"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

module.exports = { users };
