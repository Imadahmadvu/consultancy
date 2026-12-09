const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    docType: { type: String, required: true },
    fileName: { type: String, required: true },
    fileData: { type: String, required: true }
  },
  { _id: false }
);

const applicationSchema = new mongoose.Schema(
  {
    userEmail: { type: String, required: true, lowercase: true, trim: true },
    studentName: { type: String, required: true, trim: true },
    phone: { type: String, default: '' },
    targetCountry: { type: String, required: true, trim: true },
    programLevel: { type: String, required: true, trim: true },
    courseTitle: { type: String, required: true, trim: true },
    intakeTerm: { type: String, default: '' },
    personalStatement: { type: String, default: '' },
    documents: { type: [documentSchema], default: [] },
    status: {
      type: String,
      enum: ['Draft', 'Submitted', 'Under Review', 'Approved', 'Rejected'],
      default: 'Submitted'
    },
    adminNote: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);