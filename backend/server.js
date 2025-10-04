import express from 'express';
import dotenv from 'dotenv';
import connectDB from './util/db.js';
import userRoute from './routers/user_route.js';
import cookieParser from 'cookie-parser';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());
const port = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server is running on port http://localhost:${port}`);
        })
    })
    .catch((err) => console.log(err));

app.use("/auth/api", userRoute)