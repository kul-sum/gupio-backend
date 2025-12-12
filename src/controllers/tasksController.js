const Task = require("../models/Task");

exports.createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);
        res.json({ message: "Task created", task });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
