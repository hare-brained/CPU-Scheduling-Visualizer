const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Result = sequelize.define('Result', {
    result_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    total_execution_time: { type: DataTypes.INTEGER, defaultValue: 0 },
    session_id: { type: DataTypes.INTEGER }
  }, {
    tableName: 'result',
    timestamps: false
  });
  return Result;
};
