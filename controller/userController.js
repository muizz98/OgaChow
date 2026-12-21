//const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const userModel = require('../model/userModel');

// Create a new user
const createUser = async (req, res) => {
  try {
    const { username, email, password, phone } = req.body;

    const ExistingUser = await userModel.findOne({ email });
    if (ExistingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const phoneExists = await userModel.findOne({ phone });
    if (phoneExists) {
      return res.status(400).json({ message: 'Phone number already exists' });
    }

// hash the password before saving it to the database
    const hashedPassword = await bcrypt.hash(password, 8);

// Create user
    const newUser = new userModel({ username, email, password: hashedPassword, phone });
    await newUser.save();
    res.status(201).json({ message: 'User created successfully', User: newUser });
  } catch (error) {
    res.status(400).json({ message: 'Error creating user:' + error.message });
  }
};


// login user
const loginUser = async (req, res) => {
  try {
    const { email, password, phone } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    res.status(200).json({ message: 'Login successful', User: user });
  } catch (error) {
    res.status(400).json({ message: 'Error logging in:' + error.message });
  }
};

module.exports = {
  createUser,
  loginUser,
};
