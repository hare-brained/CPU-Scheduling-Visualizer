import React, { useEffect, useState } from 'react';
import API from '../api';

export default function SessionForm({ initial, onSaved }) {
  const [name, setName] = useState('');
  const [algorithm, setAlgorithm] = useState('FCFS');
  const [time_quantum, setTimeQuantum] = useState(2);

  useEffect(() => {
    if (initial) {
      setName(initial.name || '');
      setAlgorithm(initial.algorithm || 'FCFS');
      setTimeQuantum(initial.time_quantum || 2);
    }
  }, [initial]);

  const submit = async (e) => {
    e.preventDefault();
    if (initial && initial.session_id) {
      await API.put(`/sessions/${initial.session_id}`, { name, algorithm, time_quantum });
    } else {
      await API.post('/sessions', { name, algorithm, time_quantum });
    }
    setName(''); setAlgorithm('FCFS'); setTimeQuantum(2);
    if (onSaved) onSaved();
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      <label className="block">
        Name
        <input value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 border mt-1" />
      </label>
      <label className="block mt-2">
        Algorithm
        <select value={algorithm} onChange={e=>setAlgorithm(e.target.value)} className="w-full p-2 border mt-1">
          <option>FCFS</option>
          <option>SJF</option>
          <option>PRIORITY</option>
          <option>RR</option>
        </select>
      </label>
      {algorithm === 'RR' && (
        <label className="block mt-2">
          Time Quantum
          <input type="number" value={time_quantum} onChange={e=>setTimeQuantum(Number(e.target.value))} className="w-full p-2 border mt-1" />
        </label>
      )}
      <div className="mt-3">
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
      </div>
    </form>
  );
}
