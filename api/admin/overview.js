const connectDB = require('../_db');
const User = require('../../backend/models/User');
const Application = require('../../backend/models/Application');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ message: 'Method Not Allowed' });

  try {
    await connectDB();

    const [users, applications] = await Promise.all([
      User.find({}, '-password').sort({ createdAt: -1 }),
      Application.find().sort({ updatedAt: -1 })
    ]);

    return res.status(200).json({
      usersCount: users.length,
      applicationsCount: applications.length,
      users,
      applications
    });
  } catch (error) {
    console.error('Admin overview API error:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};