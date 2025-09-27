const sequelize = require('../db');
const SessionModel = require('./session');
const ProcessModel = require('./process');
const ResultModel = require('./result');
const ScheduleModel = require('./schedule');
const MetricModel = require('./metric');

const Session = SessionModel(sequelize);
const Process = ProcessModel(sequelize);
const Result = ResultModel(sequelize);
const Schedule = ScheduleModel(sequelize);
const Metric = MetricModel(sequelize);

// Associations
Session.hasMany(Process, { foreignKey: 'session_id', onDelete: 'CASCADE' });
Process.belongsTo(Session, { foreignKey: 'session_id' });

Session.hasMany(Result, { foreignKey: 'session_id', onDelete: 'CASCADE' });
Result.belongsTo(Session, { foreignKey: 'session_id' });

Result.hasMany(Schedule, { foreignKey: 'result_id', onDelete: 'CASCADE' });
Schedule.belongsTo(Result, { foreignKey: 'result_id' });

Process.hasMany(Schedule, { foreignKey: 'process_id', onDelete: 'CASCADE' });
Schedule.belongsTo(Process, { foreignKey: 'process_id' });

Result.hasMany(Metric, { foreignKey: 'result_id', onDelete: 'CASCADE' });
Metric.belongsTo(Result, { foreignKey: 'result_id' });

Process.hasMany(Metric, { foreignKey: 'process_id', onDelete: 'CASCADE' });
Metric.belongsTo(Process, { foreignKey: 'process_id' });

module.exports = {
  sequelize,
  Session,
  Process,
  Result,
  Schedule,
  Metric
};
