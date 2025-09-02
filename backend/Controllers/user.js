

const db = require('../Connection/conn');
const { eq } = require('drizzle-orm');
const { users } = require('../Modals/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const cookieOptions = {
    httpOnly: true,
    secure: false,
    sameSite: 'Lax'
};


exports.signUp = async (req, res) => {
    try {
        // res.status(200).json({ message: 'Reached signUp endpoint' });
        console.log("Reached signUp endpoint");
        const { channelName, userName, email, about, profilePic, password } = req.body;

        // Check if user exists
        const existing = await db.select().from(users).where(eq(users.userName, userName)).limit(1);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'Username already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.insert(users).values({
            channelName,
            userName,
            email,
            about,
            profilePic,
            password: hashedPassword
        });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error); // Log error to server console
        res.status(500).json({ error: error.message || 'Server error hello', details: error });
    }
};


exports.signIn = async (req, res) => {
    try {
        const { userName, password } = req.body;
        const found = await db.select().from(users).where(eq(users.userName, userName)).limit(1);
        if (found.length === 0) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        const user = found[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid credentials, password does not match' });
        }

        const token = jwt.sign(
            { id: user.id, userName: user.userName },
            process.env.JWT || 'your_jwt_secret',
            { expiresIn: '7d' }
        );
        console.log(token); // header.payload.signature

        res.cookie('token', token, cookieOptions);
        res.status(200).json({ message: 'Signed in successfully', token });
    } catch (error) {
        res.status(500).json({ error: 'Server error when signing in' });
    }
};

exports.logout = async (req, res) => {
    res.clearCookie('token', cookieOptions).json({ message: 'Logged out successfully' });
};