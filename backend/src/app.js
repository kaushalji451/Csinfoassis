const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config();

const AuthRouter = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
const AgentRouter = require('./routes/agent');
const TaskRouter = require('./routes/task');

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/auth', AuthRouter);
app.use('/api/protected', protectedRoutes);
app.use('/api/agents', AgentRouter);
app.use('/api/tasks', TaskRouter);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen('3000', () => {
    console.log(`Server is running on port 3000`);
});

