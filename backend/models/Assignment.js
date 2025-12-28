const mongoose = require('mongoose');
module.exports = mongoose.model('Assignment', new mongoose.Schema({
  title: String,
  description: String, // Stores "Easy", "Medium", "Hard"
  question: String,    // Stores the actual problem text
  sampleTables: [
    {
      tableName: String,
      columns: [{ columnName: String, dataType: String }],
      rows: [mongoose.Schema.Types.Mixed]
    }
  ],
  expectedOutput: {
    type: { type: String }, // 'table' or other types
    value: [mongoose.Schema.Types.Mixed]
  }
}, { timestamps: true }));
