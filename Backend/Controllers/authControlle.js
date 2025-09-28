import pool from '../database/db.js'; // Adjust path as necessary
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.SECRET_KEY; 
const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || 12); 


/**
 * Generates a JWT token for the authenticated user.
 * @param {string} userId - The UUID of the user.
 * @param {string} anonymousProfileId - The UUID of the user's current anonymous identity.
 * @returns {string} The signed JWT.
 */
const generateToken = (userId, anonymousProfileId) => {
    return jwt.sign(
        { userId, anonymousProfileId },
        SECRET_KEY,
        { expiresIn: '7d' } // Token expires in 7 days
    );
};

// --- Controller Functions ---

export const register = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        // 1. Check if the user already exists
        const userCheck = await pool.query('SELECT user_id FROM users WHERE email = $1 AND is_deleted = FALSE', [email]);
        if (userCheck.rows.length > 0) {
            return res.status(409).json({ message: 'User already exists.' });
        }

        // 2. Hash the password
        const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);

        // 3. Begin Transaction (Crucial for atomic operations)
        await pool.query('BEGIN');

        // 4. Insert into users table
        const userInsertQuery = `
            INSERT INTO users (email, password_hash)
            VALUES ($1, $2)
            RETURNING user_id;
        `;
        const userResult = await pool.query(userInsertQuery, [email, passwordHash]);
        const userId = userResult.rows[0].user_id;

        // 5. Create Anonymous Profile (for community features)
        // Generate a random, temporary username (using sillyname or similar logic in a real app)
        const anonymousUsername = `User${Math.floor(Math.random() * 90000) + 10000}`;
        
        const profileInsertQuery = `
            INSERT INTO anonymous_profiles (user_id, anonymous_username)
            VALUES ($1, $2)
            RETURNING anonymous_profile_id;
        `;
        const profileResult = await pool.query(profileInsertQuery, [userId, anonymousUsername]);
        const anonymousProfileId = profileResult.rows[0].anonymous_profile_id;

        // 6. Commit Transaction
        await pool.query('COMMIT');

        // 7. Generate JWT and Respond
        const token = generateToken(userId, anonymousProfileId);

        return res.status(201).json({
            message: 'Registration successful. Welcome to CalmCore!',
            token,
            user: { userId, anonymousUsername }
        });

    } catch (error) {
        await pool.query('ROLLBACK');
        console.error('Registration error:', error);
        return res.status(500).json({ message: 'Registration failed due to a server error.' });
    }
};

// --------------------------------------------------------------------------------------

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        // 1. Find the user and their associated anonymous profile
        const userQuery = `
            SELECT u.user_id, u.password_hash, ap.anonymous_profile_id, ap.anonymous_username
            FROM users u
            JOIN anonymous_profiles ap ON u.user_id = ap.user_id
            WHERE u.email = $1 AND u.is_deleted = FALSE;
        `;
        const result = await pool.query(userQuery, [email]);

        if (result.rows.length === 0) {
            // Use a generic message to prevent user enumeration attacks
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        const user = result.rows[0];
        
        // 2. Compare the password hash
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // 3. Generate JWT
        const token = generateToken(user.user_id, user.anonymous_profile_id);

        // 4. Respond with success
        return res.status(200).json({
            message: 'Login successful.',
            token,
            user: { userId: user.user_id, anonymousUsername: user.anonymous_username }
        });

    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ message: 'Login failed due to a server error.' });
    }
};