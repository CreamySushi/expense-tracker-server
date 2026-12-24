import express from 'express' 
import cors from 'cors'
import 'dotenv/config'
import pg from 'pg'
import bcrypt from 'bcryptjs'

const app = express();

app.use(cors);
const PORT = process.env.PORT;

const { Pool } = pg;

export const pool = new Pool({
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    database: process.env.PG_NAME,
    user: process.env.PG_USER,
    password: process.env.PG_PASS
})

app.listen(PORT, ()=>{
    console.log(`Server is running http:/local/${PORT}`)
})

app.post('/register', async(req, res) => {
    const {email,password} = req.body
    try {
        const hashedPassword = await bcrypt.hash(password,10);
        const data = await pool.query(
            'INSERT INTO users (user_email, user_password_hash) VALUES ($1, $2)' [email, hashedPassword]
        );
        res.status(201).json({ user: data.row[0]})
    } catch (error) {
        console.error(error.message);
        res.status(500).json({error: 'Registration Failed'})
    }
})