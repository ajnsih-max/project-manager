const Project = require('../models/Project');
exports.getProjects = async (req, res) => {
  const projects = await Project.find({ owner: req.user._id }).populate('owner','name email');
  res.json(projects);
};
exports.createProject = async (req, res) => {
  const project = await Project.create({ title: req.body.title, description: req.body.description, owner: req.user._id });
  res.status(201).json(project);
};
exports.updateProject = async (req, res) => {
  const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
};
exports.deleteProject = async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};