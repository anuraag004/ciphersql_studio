const { pool } = require('../config/db');

const executeQuery = async (query) => {
    const forbiddenKeywords = /DROP|DELETE|TRUNCATE|ALTER|UPDATE|INSERT/i;

    if (forbiddenKeywords.test(query)) {
        throw new Error('Destructive queries are not allowed in this environment.');
    }

    try {
        const result = await pool.query(query);
        return result.rows;
    } catch (error) {
        throw new Error(error.message);
    }
};

module.exports = { executeQuery };