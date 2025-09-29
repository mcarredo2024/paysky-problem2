const User = require('../models/user');

exports.getAllUsers = (req, res) => {
  res.json(User.findAll());
};

exports.getUserById = (req, res) => {
  const user = User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

exports.createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'Name and email required' });
  const newUser = User.create({ name, email });
  res.status(201).json(newUser);
};

exports.updateUser = (req, res) => {
  const updatedUser = User.update(req.params.id, req.body);
  if (!updatedUser) return res.status(404).json({ message: 'User not found' });
  res.json(updatedUser);
};

exports.deleteUser = (req, res) => {
  const success = User.delete(req.params.id);
  if (!success) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted successfully' });
};
