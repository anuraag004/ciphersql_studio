const { generateHint } = require('../services/llmService');
const Assignment = require('../models/Assignment');

exports.getHint = async (req, res) => {
  const { assignmentId, userQuery } = req.body;
  try {
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) return res.status(404).json({ error: 'Assignment not found' });

    const hint = await generateHint(assignment, userQuery);
    res.json({ hint });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};