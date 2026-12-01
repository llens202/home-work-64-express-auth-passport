import express from "express";
import cookieParser from "cookie-parser";
import pug from "pug";
import ejs from "ejs";
import { sessionMiddleware } from './middlewares/sessionMiddleware.js';
import passport from './config/passport.js';
import { getRoot } from './controllers/rootController.js';  
import usersRoutes from './routes/usersRoutes.js';
import articlesRoutes from './routes/articlesRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { logRequests } from './middlewares/logRequests.js';
import { errorHandler } from './middlewares/errorHandler.js';
import themeRoutes from './routes/themeRoutes.js';
import 'dotenv/config';


const app = express();

app.use(cookieParser());

app.use(express.static('public'));

app.engine('pug', pug.__express);
app.engine('ejs', ejs.__express);

app.set('views', './views');


app.use(express.json());

app.use(sessionMiddleware);

app.use(passport.initialize());
app.use(passport.session());

app.use(logRequests);

 app.get("/", getRoot);

 app.get('/protected', (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    res.status(200).json({
        message: 'You have access to the protected route',
        user: {
            id: req.user.id,
            name: req.user.name,
            email: req.user.email
        }
    });
});
 
 app.use("/articles", articlesRoutes);

 app.use("/users", usersRoutes);

 app.use("/theme", themeRoutes);

 app.use("/auth", authRoutes);

 app.use(errorHandler);

 app.listen(3000, () => {
    console.log('Server is running on port 3000');
 });

 