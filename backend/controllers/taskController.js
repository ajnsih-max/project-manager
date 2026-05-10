const Task = require('../models/Task');
exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ project: req.params.projectId }).populate('assignedTo','name email');
  res.json(tasks);
};
exports.createTask = async (req, res) => {
  const task = await Task.create({ ...req.body, project: req.params.projectId, createdBy: req.user._id });
  res.status(201).json(task);
};
exports.updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!task) return res.status(404).json({ message: 'Not found' });
  res.json(task);
};
exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};