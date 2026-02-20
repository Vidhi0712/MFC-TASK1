const mongoose = require('mongoose');

const CandidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: { type: String, required: true }, // Job role (e.g., "Developer")
  resume: { type: String }, // Resume text
  stage: { 
    type: String, 
    enum: ['APPLIED', 'SCREENING', 'INTERVIEW', 'HIRED', 'REJECTED'],
    default: 'APPLIED'
  },
  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Candidate', CandidateSchema);