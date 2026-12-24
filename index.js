import express from 'express' 
import cors from 'cors'
import 'dotenv/config'
import pg from 'pg'
import bcrypt from 'bcryptjs'

const app = express();

app.use(cors());
app.use(express.json())
const PORT = process.env.PORT;

const { Pool } = pg;

export const pool = new Pool({
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    database: process.env.PG_NAME,
    user: process.env.PG_USER,
    password: process.env.PG_PASS
})



app.post('/register', async(req, res) => {
    const {email,password} = req.body
    try {
        const hashedPassword = await bcrypt.hash(password,10);
        const data = await pool.query(
            'INSERT INTO users (user_email, user_password_hash) VALUES ($1, $2) RETURNING user_id, user_email, created_at', [email, hashedPassword]
        );
        res.status(201).json({ user: data.rows[0]})
    } catch (error) {
        console.error(error.message);
        res.status(500).json({error: 'Registration Failed'})
    }
})

app.post('/login', async(req, res) => {
    const {email, password} = req.body
    try {
        const data = await pool.query(
            'SELECT user_id FROM users '
        )

        const compare = await bcrypt.compare(password, hashedPassword)
    } catch (error) {
        
    }
})

app.listen(PORT, ()=>{
    console.log(`Server is running http://localhost:${PORT}`)
})