const express = require('express');
const app = express();
app.use(express.json());
const cookieParser = require('cookie-parser');
app.use(cookieParser());
const cors = require('cors');
require('dotenv').config();
const PORT = process.env.PORT || 7000;
const dbConnect = require('./config/database');

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.get('/', (request, response) => {
    response.send(`QA Forum API Running`);
});

const authRoutes = require('./routes/authRoutes');
const questionRoutes = require('./routes/questionRoutes');
const answerRoutes = require('./routes/answerRoutes');
const adminDashboardRoute = require('./routes/adminDashboardRoute');

app.use('/api', authRoutes);
app.use('/api', questionRoutes);
app.use('/api', answerRoutes);
app.use('/api', adminDashboardRoute);

dbConnect();

app.listen(PORT, () => {
    console.log(`Server Started at PORT ${PORT}`);
});
