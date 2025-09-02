
/** @type { import("drizzle-kit").Config } */
module.exports = {
  schema: ["./Modals/user.js", "./Modals/video.js", "./Modals/comment.js"],    // points to your Drizzle models
  out: "./drizzle",             // folder for migrations
  dialect: "postgresql",        // <-- replace `driver: "pg"` with this
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
};
