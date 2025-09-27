const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Metric = sequelize.define('Metric', {
    metric_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    completion_time: DataTypes.INTEGER,
    waiting_time: DataTypes.INTEGER,
    TAT: DataTypes.INTEGER,
    process_id: { type: DataTypes.INTEGER },
    result_id: { type: DataTypes.INTEGER }
  }, {
    tableName: 'metrics',
    timestamps: false
  });
  return Metric;
};
