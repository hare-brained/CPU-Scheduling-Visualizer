const { Process } = require('../models');

module.exports = {
  async updateProcess(req, res) {
    try {
      const pid = req.params.pid;
      const p = await Process.findByPk(pid);
      if (!p) return res.status(404).json({ error: 'not found' });
      const { arr_time, burst_time, priority } = req.body;
      const updates = {};
      if (arr_time !== undefined) updates.arr_time = arr_time;
      if (burst_time !== undefined) updates.burst_time = burst_time;
      if (priority !== undefined) updates.priority = priority;
      await p.update(updates);
      res.json(p);
    } catch (err) {
      res.status(500).json({ error: 'failed to update' });
    }
  },

  async deleteProcess(req, res) {
    try {
      const pid = req.params.pid;
      const p = await Process.findByPk(pid);
      if (!p) return res.status(404).json({ error: 'not found' });
      await p.destroy();
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: 'failed to delete' });
    }
  }
};
