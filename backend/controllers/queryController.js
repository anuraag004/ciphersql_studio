const { executeQuery } = require('../services/queryExecutor');
exports.runQuery = async (req, res) => {
    const { query } = req.body;
    try {
        const results = await executeQuery(query);
        res.json({ results });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};