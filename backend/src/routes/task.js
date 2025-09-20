const express = require('express');
const router = express.Router();
const multer = require('multer');
const XLSX = require('xlsx');
const Agent = require('../model/Agent');
const Task = require('../model/Task');
const {authMiddleware} = require('../middleware/auth');


const TaskRouter = express.Router();

// Multer setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

// POST /tasks/upload → Upload CSV/Excel and distribute tasks
// POST /tasks/upload → Upload CSV/Excel and distribute tasks
TaskRouter.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

        // Parse Excel/CSV file
        const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(sheet);

        if (!rows.length) return res.status(400).json({ message: 'No data found in file' });

        // Fetch all agents
        const agents = await Agent.find();
        if (!agents.length) return res.status(400).json({ message: 'No agents found. Add agents first.' });

        const totalAgents = agents.length;
        const totalTasks = rows.length;

        // Calculate basic distribution
        const baseCount = Math.floor(totalTasks / totalAgents); // tasks per agent
        const remainder = totalTasks % totalAgents; // remaining tasks

        const tasks = [];
        let rowIndex = 0;

        for (let i = 0; i < totalAgents; i++) {
            // Each agent gets baseCount tasks
            let agentTaskCount = baseCount;
            // Distribute remainder sequentially
            if (i < remainder) agentTaskCount += 1;

            for (let j = 0; j < agentTaskCount; j++) {
                const row = rows[rowIndex];
                tasks.push({
                    agentId: agents[i]._id,
                    firstName: row.firstName || row.Name || 'Unknown',
                    phone: row.phone || row.Phone || 'N/A',
                    notes: row.notes || row.Notes || '',
                });
                rowIndex++;
            }
        }

        // Save tasks to DB
        await Task.insertMany(tasks);

        res.status(201).json({ 
            message: 'Tasks uploaded and distributed successfully', 
            tasksInserted: tasks.length 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});


// GET /tasks/:agentId → Get tasks for a specific agent
TaskRouter.get('/:agentId', authMiddleware, async (req, res) => {
    try {
        const { agentId } = req.params;
        const tasks = await Task.find({ agentId });
        res.status(200).json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = TaskRouter;
