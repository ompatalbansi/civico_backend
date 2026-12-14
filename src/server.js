
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import ratelimit from "express-rate-limit";
import connectDB from "./connection/db.connect.js";
import { complaint_router } from "./routes/complaint.route.js";
import cspMiddleware from "./middleware/csp.middleware.js";
import { User } from "./models/user.model.js";




dotenv.config();  // config env
const app = express();

// Trust reverse proxy (e.g. Heroku, Render, AWS, Nginx) for rate limiting and secure cookies
app.set('trust proxy', 1);

const limiter = ratelimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests, please try again later.'
  }
});
app.use(cookieParser());

// possible frontend URLs
const frontendUrl = process.env.FRONTEND_URL ? process.env.FRONTEND_URL.replace(/\/$/, "") : "";

// 
const allowedOrigins = [frontendUrl, "http://127.0.0.1:5173", "http://localhost:5173", "http://localhost:5174", "http://localhost:5175"].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {

        // Allow requests with no origin (e.g. mobile apps, curl, Postman) or matching origins
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error(`Not allowed by CORS: ${origin}`));
        }
    },
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    preflightContinue: false,
    optionsSuccessStatus: 200,
    credentials: true
}));
//app.options('*', cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cspMiddleware);
app.use(limiter);






connectDB(process.env.MONGODB_URI).then(() => {
    console.log("db connected");
});
app.use(`/${process.env.API_KEY}/v1`, complaint_router);

app.get("/om", (req, res) => {
    console.log("om is here");
    res.json({
        msg: "om is here"
    })
})

app.post("/admin", async (req, res) => {
    try {
        const { userName, password } = req.body;
        const user = new User({userName, password});
        await user.save();
        res.json(user);
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message+" :? admin not created"});
    }
})

app.listen(process.env.PORT || 3001, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
});

