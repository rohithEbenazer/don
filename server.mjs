import express from 'express';
import dotenv from 'dotenv';
import router from './router/router.mjs';
import {DB} from './DB/db.mjs';
DB();
const app=express();
const PORT=process.env.PORT||3000;



dotenv.config();
app.use('/api',router);

app.listen(PORT,()=>{console.log("server.is runnng on port"+PORT)});
