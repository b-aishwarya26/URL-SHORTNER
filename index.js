import express from 'express';
import connectToDB from './config/db.js';
import "dotenv/config";
import urlRouter from './routes/url.js';
import { redirectToUrl } from './controllers/Url.js';

const app = express();
const PORT = process.env.PORT;

// Connect to DB
connectToDB();

app.use(express.json());

//API ROUTES
app.use('/api/url',urlRouter);
app.get("/:shortId", redirectToUrl);

app.listen(PORT, () => {
    console.log("Server is running on port" + PORT);
});

