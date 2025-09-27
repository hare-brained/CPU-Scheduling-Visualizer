const { Session, Process } = require('../models');

module.exports = {
  async createSession(req, res) {
    try {
      const { name, algorithm, time_quantum } = req.body;
      const s = await Session.create({ name, algorithm, time_quantum });
      res.status(201).json(s);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'create session failed' });
    }
  },

  async listSessions(req, res) {
    try {
      const sessions = await Session.findAll();
      res.json(sessions);
    } catch (err) {
      res.status(500).json({ error: 'failed to list sessions' });
    }
  },

  async getSession(req, res) {
    try {
      const id = req.params.id;
      const session = await Session.findByPk(id, { include: [Process] });
      if (!session) return res.status(404).json({ error: 'not found' });
      res.json(session);
    } catch (err) {
      res.status(500).json({ error: 'failed to get session' });
    }
  },

  async updateSession(req, res) {
    try {
      const id = req.params.id;
      const session = await Session.findByPk(id);
      if (!session) return res.status(404).json({ error: 'not found' });
      await session.update(req.body);
      res.json(session);
    } catch (err) {
      res.status(500).json({ error: 'failed to update' });
    }
  },

  async deleteSession(req, res) {
    try {
      const id = req.params.id;
      const session = await Session.findByPk(id);
      if (!session) return res.status(404).json({ error: 'not found' });
      await session.destroy();
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: 'failed to delete' });
    }
  },

  async createProcessForSession(req, res) {
    try {
      const session_id = req.params.id;
      const s = await Session.findByPk(session_id);
      if (!s) return res.status(404).json({ error: 'session not found' });
      const { arr_time = 0, burst_time, priority = 0 } = req.body;
      const process = await s.createProcess({
        arr_time,
        burst_time,
        original_burst_time: burst_time,
        priority
      });
      res.status(201).json(process);
    } catch (err) {
      res.status(500).json({ error: 'failed to create process' });
    }
  },

  async listProcessesForSession(req, res) {
    try {
      const session_id = req.params.id;
      const s = await Session.findByPk(session_id, { include: ['Processes'] });
      if (!s) return res.status(404).json({ error: 'session not found' });
      const procs = await s.getProcesses();
      res.json(procs);
    } catch (err) {
      res.status(500).json({ error: 'failed to list processes' });
    }
  }
};
