import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { connectionToDb } from './config/db.js';
import authRouter  from './router/auth.js'

const app = express();

//connec to database
connectionToDb();

app.use(express.json());


app.use('/api/auth',authRouter);




const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`server is live on PORT ${PORT}`);
});
