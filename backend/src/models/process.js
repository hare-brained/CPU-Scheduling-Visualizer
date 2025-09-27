const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Process = sequelize.define('Process', {
    pid: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    arr_time: { type: DataTypes.INTEGER, defaultValue: 0 },
    burst_time: { type: DataTypes.INTEGER, allowNull: false },
    original_burst_time: { type: DataTypes.INTEGER, allowNull: false },
    priority: { type: DataTypes.INTEGER, defaultValue: 0 }
  }, {
    tableName: 'process',
    timestamps: false
  });
  return Process;
};
