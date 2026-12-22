import express from 'express' 
import cors from 'cors'
import 'dotenv/config'

const app = express();

app.use(cors)
const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`Server is running http:/local/${PORT}`)
})

app.post('/login', (req,res)=> {
    try {
        const email =
    } catch (error) {
        
    }
})