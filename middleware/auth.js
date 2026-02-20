const jwt = require('jsonwebtoken');

// Verify if user is logged in
exports.verifyToken = (req, res, next) => {
  const token = req.header('Authorization');
  
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

// Check if user is a Recruiter
exports.isRecruiter = (req, res, next) => {
  if (req.user.role !== 'Recruiter') {
    return res.status(403).json({ msg: 'Access denied. Recruiter only.' });
  }
  next();
};