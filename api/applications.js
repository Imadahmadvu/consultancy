const connectDB = require('./_db');
const Application = require('../backend/models/Application');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    await connectDB();

    if (req.method === 'GET') {
      const filter = {};
      if (req.query && req.query.email) {
        filter.userEmail = req.query.email.toLowerCase().trim();
      }
      const apps = await Application.find(filter).sort({ updatedAt: -1 });
      return res.status(200).json({ count: apps.length, data: apps });
    }

    if (req.method === 'POST') {
      const {
        userEmail,
        studentName,
        phone,
        targetCountry,
        preferredUniversity,
        programLevel,
        courseTitle,
        intakeTerm,
        previousQualification,
        cgpaOrMarks,
        englishTestScore,
        budgetRange,
        scholarshipNeeded,
        personalStatement,
        documents,
        status
      } = req.body || {};
      if (!userEmail || !studentName || !targetCountry || !programLevel || !courseTitle) {
        return res.status(400).json({
          message: 'Email, student name, target country, program level, and course title are required.'
        });
      }

      const normalizedEmail = userEmail.toLowerCase().trim();

      const savedApp = await Application.findOneAndUpdate(
        { userEmail: normalizedEmail },
        {
          userEmail: normalizedEmail,
          studentName: studentName.trim(),
          phone: (phone || '').trim(),
          targetCountry: targetCountry.trim(),
          programLevel: programLevel.trim(),
          courseTitle: courseTitle.trim(),
          intakeTerm: (intakeTerm || '').trim(),
          personalStatement: (personalStatement || '').trim(),
          documents: Array.isArray(documents) ? documents : [],
          status: status || 'Submitted'
        },
        { new: true, upsert: true, runValidators: true }
      );

      return res.status(200).json({
        message: 'Application saved successfully!',
        data: savedApp
      });
    }

    if (req.method === 'PATCH') {
      const { id, status, adminNote } = req.body || {};
      if (!id) {
        return res.status(400).json({ message: 'Application ID is required.' });
      }

      const updated = await Application.findByIdAndUpdate(
        id,
        {
          ...(status ? { status } : {}),
          ...(typeof adminNote === 'string' ? { adminNote } : {})
        },
        { new: true, runValidators: true }
      );

      if (!updated) {
        return res.status(404).json({ message: 'Application not found.' });
      }

      return res.status(200).json({
        message: 'Application status updated!',
        data: updated
      });
    }

    return res.status(405).json({ message: 'Method Not Allowed' });
  } catch (error) {
    console.error('Applications API error:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};