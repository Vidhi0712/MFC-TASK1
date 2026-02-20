const express = require('express');
const router = express.Router();

const Candidate = require('../models/Candidate');
const { verifyToken, isRecruiter } = require('../middleware/auth');

// (Recruiter) CREATE a candidate
router.post('/', verifyToken, isRecruiter, async (req, res) => {
  try {
    const { name, email, role, resume } = req.body;

    const candidate = await Candidate.create({
      name,
      email,
      role,
      resume,
      stage: 'APPLIED',
      createdBy: req.user.id
    });

    res.status(201).json(candidate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (Recruiter) READ all candidates
router.get('/', verifyToken, isRecruiter, async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (Recruiter) READ one candidate by id
router.get('/:id', verifyToken, isRecruiter, async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) return res.status(404).json({ msg: 'Candidate not found' });
    res.json(candidate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (Recruiter) UPDATE candidate fields (NOT stage here)
router.put('/:id', verifyToken, isRecruiter, async (req, res) => {
  try {
    const { name, email, role, resume } = req.body;

    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      { name, email, role, resume },
      { new: true }
    );

    if (!candidate) return res.status(404).json({ msg: 'Candidate not found' });
    res.json(candidate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (Recruiter) DELETE candidate
router.delete('/:id', verifyToken, isRecruiter, async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndDelete(req.params.id);
    if (!candidate) return res.status(404).json({ msg: 'Candidate not found' });
    res.json({ msg: 'Candidate deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (Recruiter) MOVE candidate to next stage (pipeline)
router.patch('/:id/next', verifyToken, isRecruiter, async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) return res.status(404).json({ msg: 'Candidate not found' });

    const result = req.body?.result; // optionally HIRED or REJECTED

    if (candidate.stage === 'APPLIED') candidate.stage = 'SCREENING';
    else if (candidate.stage === 'SCREENING') candidate.stage = 'INTERVIEW';
    else if (candidate.stage === 'INTERVIEW') {
      // At INTERVIEW you must decide final result
      if (result !== 'HIRED' && result !== 'REJECTED') {
        return res.status(400).json({ msg: "At INTERVIEW stage, send { result: 'HIRED' } or { result: 'REJECTED' }" });
      }
      candidate.stage = result;
    } else {
      return res.status(400).json({ msg: 'Candidate already in final stage (HIRED/REJECTED)' });
    }

    await candidate.save();
    res.json(candidate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (Candidate) VIEW own status
router.get('/me/status', verifyToken, async (req, res) => {
  try {
    // Candidate should see only their own.
    // We find candidate record by the logged-in user's email.
    const candidate = await Candidate.findOne({ email: req.user.email });

    if (!candidate) return res.status(404).json({ msg: 'No candidate record found for this user email' });

    // If logged-in user is Candidate, allow. If Recruiter, also okay.
    if (req.user.role === 'Candidate' && candidate.email !== req.user.email) {
      return res.status(403).json({ msg: 'Access denied' });
    }

    res.json({ stage: candidate.stage, name: candidate.name, email: candidate.email, role: candidate.role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;