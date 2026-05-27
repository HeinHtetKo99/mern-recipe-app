const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const app = express();
require('dotenv').config();
const recipesRoutes = require('./routes/recipes');
const cors = require('cors');
const usersRoutes = require('./routes/usersRoutes');
const cookieParser = require('cookie-parser');
const AuthMiddleware = require('./middlewares/AuthMiddleware');
const cron = require('node-cron');
const sendEmail = require('./helpers/sendEmail');
const EmailQueue = require('./queues/emailqueue');

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());
app.use(express.static('public'));
app.set('views', 'views');
app.set('view engine', 'ejs');

const mongoURL = "mongodb+srv://woosky101:woosky101@mernstack.aqjwtwp.mongodb.net/?appName=MernStack"
mongoose.connect(mongoURL).then(() => {
    console.log('Connected to MongoDB');
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
        cron.schedule('*/2 * * * * *', () => {
            console.log('running a task every 2 seconds');
          });
    });
});

app.get('/', (req, res) => {
    res.render('email', {name: 'John'});
});

app.get('/api/test', (req, res) => {
    res.json({message: 'Test successful'});
});
app.use('/api/recipes',AuthMiddleware, recipesRoutes);

app.use('/api/users', usersRoutes);

app.get('/set-cookie', (req, res) => {
    res.cookie('name', 'John', {httpOnly: true});
    res.send({message: 'Cookie set'});
});

app.get('/get-cookie', (req, res) => {
    res.send(req.cookies);
});


app.get('/send-email',(req, res) => {   
    sendEmail({
         viewFileName: 'email',
         data: {name: 'John'}, 
         from: 'testing@gmail.com', 
         to: 'testing12@gmail.com', 
         subject: 'Hello this is a test email'
        });

      res.send({message: 'Email sent'});
});