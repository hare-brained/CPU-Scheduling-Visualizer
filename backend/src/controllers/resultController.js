const { Session, Process, Result, Schedule, Metric } = require('../models');

function simulate(processes, algorithm = 'FCFS', timeQuantum = 2) {
  const procs = processes.map(p => ({
    pid: p.pid,
    arr_time: Number(p.arr_time),
    burst_time: Number(p.burst_time),
    original_burst_time: Number(p.original_burst_time),
    priority: Number(p.priority),
    remaining: Number(p.burst_time)
  }));

  let currentTime = 0;
  const schedule = [];
  const completed = new Set();

  if (algorithm === 'FCFS') {
    procs.sort((a, b) => a.arr_time - b.arr_time || a.pid - b.pid);
    for (const p of procs) {
      currentTime = Math.max(currentTime, p.arr_time);
      schedule.push({ pid: p.pid, start: currentTime, end: currentTime + p.burst_time, duration: p.burst_time });
      currentTime += p.burst_time;
      completed.add(p.pid);
    }
  } else if (algorithm === 'SJF') {
    const pending = [...procs];
    while (pending.length) {
      const available = pending.filter(x => x.arr_time <= currentTime);
      let next;
      if (available.length === 0) {
        currentTime = pending[0].arr_time;
        continue;
      } else {
        available.sort((a, b) => a.burst_time - b.burst_time || a.arr_time - b.arr_time || a.pid - b.pid);
        next = available[0];
      }
      schedule.push({ pid: next.pid, start: currentTime, end: currentTime + next.burst_time, duration: next.burst_time });
      currentTime += next.burst_time;
      pending.splice(pending.findIndex(x => x.pid === next.pid), 1);
      completed.add(next.pid);
    }
  } else if (algorithm === 'PRIORITY') {
    const pending = [...procs];
    while (pending.length) {
      const available = pending.filter(x => x.arr_time <= currentTime);
      let next;
      if (available.length === 0) {
        currentTime = pending[0].arr_time;
        continue;
      } else {
        available.sort((a, b) => a.priority - b.priority || a.arr_time - b.arr_time || a.pid - b.pid);
        next = available[0];
      }
      schedule.push({ pid: next.pid, start: currentTime, end: currentTime + next.burst_time, duration: next.burst_time });
      currentTime += next.burst_time;
      pending.splice(pending.findIndex(x => x.pid === next.pid), 1);
      completed.add(next.pid);
    }
  } else if (algorithm === 'RR') {
    const queue = [];
    procs.sort((a, b) => a.arr_time - b.arr_time || a.pid - b.pid);
    let i = 0;
    while (completed.size < procs.length) {
      while (i < procs.length && procs[i].arr_time <= currentTime) {
        queue.push(procs[i]);
        i++;
      }
      if (queue.length === 0) {
        if (i < procs.length) {
          currentTime = procs[i].arr_time;
          continue;
        } else break;
      }
      const p = queue.shift();
      const slice = Math.min(timeQuantum, p.remaining);
      schedule.push({ pid: p.pid, start: currentTime, end: currentTime + slice, duration: slice });
      currentTime += slice;
      p.remaining -= slice;
      while (i < procs.length && procs[i].arr_time <= currentTime) {
        queue.push(procs[i]);
        i++;
      }
      if (p.remaining > 0) {
        queue.push(p);
      } else {
        completed.add(p.pid);
      }
    }
  } else {
    throw new Error('Unknown algorithm');
  }

  const metrics = procs.map(p => {
    const entries = schedule.filter(s => s.pid === p.pid);
    const completion = entries.length ? entries[entries.length - 1].end : 0;
    const turnaround = completion - p.arr_time;
    const waiting = turnaround - p.original_burst_time;
    return {
      pid: p.pid,
      completion_time: completion,
      TAT: turnaround,
      waiting_time: waiting
    };
  });

  const total_execution_time = schedule.length ? Math.max(...schedule.map(s => s.end)) - Math.min(...schedule.map(s => s.start)) : 0;

  return { schedule, metrics, total_execution_time };
}

module.exports = {
  async runSchedulingForSession(req, res) {
    try {
      const session_id = req.params.id;
      const session = await Session.findByPk(session_id, { include: [Process] });
      if (!session) return res.status(404).json({ error: 'session not found' });

      const { algorithm = session.algorithm || 'FCFS', time_quantum = session.time_quantum || 2 } = req.body;

      const processes = await Process.findAll({ where: { session_id } });
      if (!processes.length) return res.status(400).json({ error: 'no processes to schedule' });

      const result = simulate(processes.map(p => p.toJSON()), algorithm.toUpperCase(), Number(time_quantum));

      const r = await Result.create({ session_id, total_execution_time: result.total_execution_time });
      const scheduleRows = result.schedule.map(s => ({
        result_id: r.result_id,
        process_id: s.pid,
        start_time: s.start,
        end_time: s.end,
        duration: s.duration
      }));
      await Schedule.bulkCreate(scheduleRows);

      const metricRows = result.metrics.map(m => ({
        result_id: r.result_id,
        process_id: m.pid,
        completion_time: m.completion_time,
        waiting_time: m.waiting_time,
        TAT: m.TAT
      }));
      await Metric.bulkCreate(metricRows);

      res.status(201).json({ result_id: r.result_id, total_execution_time: r.total_execution_time });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'failed to run scheduling' });
    }
  },

  async getResult(req, res) {
    try {
      const id = req.params.id;
      const r = await Result.findByPk(id, {
        include: [
          { model: Schedule, include: [] },
          { model: Metric, include: [] }
        ]
      });
      if (!r) return res.status(404).json({ error: 'result not found' });
      res.json(r);
    } catch (err) {
      res.status(500).json({ error: 'failed to get result' });
    }
  },

  async getSchedule(req, res) {
    try {
      const id = req.params.id;
      const schedule = await Schedule.findAll({ where: { result_id: id }, order: [['start_time', 'ASC']] });
      res.json(schedule);
    } catch (err) {
      res.status(500).json({ error: 'failed to get schedule' });
    }
  },

  async getMetrics(req, res) {
    try {
      const id = req.params.id;
      const metrics = await Metric.findAll({ where: { result_id: id } });
      res.json(metrics);
    } catch (err) {
      res.status(500).json({ error: 'failed to get metrics' });
    }
  },

  async deleteResult(req, res) {
    try {
      const id = req.params.id;
      const r = await Result.findByPk(id);
      if (!r) return res.status(404).json({ error: 'not found' });
      await r.destroy();
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: 'failed to delete' });
    }
  }
};
