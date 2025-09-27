const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Schedule = sequelize.define('Schedule', {
    schedule_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    start_time: DataTypes.INTEGER,
    end_time: DataTypes.INTEGER,
    duration: DataTypes.INTEGER,
    process_id: { type: DataTypes.INTEGER }
  }, {
    tableName: 'schedule',
    timestamps: false
  });
  return Schedule;
};
