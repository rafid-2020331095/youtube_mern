
const jwt = require('jsonwebtoken');
const db = require('../Connection/conn');
const { users } = require('../Modals/user');
const { eq } = require('drizzle-orm');

const auth = async (req, res, next) => {
    const token = req.cookies.token;
    console.log("Token from cookie:inside middleware auth", token); // Debugging line
    if (!token) {
        return res.status(401).json({ error: 'No token, authorization denied' });
    }
    try {
        const decode = jwt.verify(token, process.env.JWT || 'your_jwt_secret');
        // decode.id is set in your signIn/signUp JWT payload
        const found = await db.select().from(users).where(eq(users.id, decode.id)).limit(1);
        if (found.length === 0) {
            return res.status(401).json({ error: 'User not found' });
        }
        const user = found[0];
        delete user.password; // Remove password from user object
        req.user = user;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Token is not valid,error in auth middleware' });
    }
};

module.exports = auth;