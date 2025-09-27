import React, { useState } from 'react';
import API from '../api';

export default function ProcessForm({ sessionId, onSaved }) {
  const [arr_time, setArr] = useState(0);
  const [burst_time, setBurst] = useState(1);
  const [priority, setPriority] = useState(0);

  const submit = async (e) => {
    e.preventDefault();
    await API.post(`/sessions/${sessionId}/processes`, { arr_time, burst_time, priority });
    setArr(0); setBurst(1); setPriority(0);
    if (onSaved) onSaved();
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      <label>Arrival Time <input type="number" value={arr_time} onChange={e=>setArr(Number(e.target.value))} className="w-full p-2 border mt-1" /></label>
      <label>Burst Time <input type="number" value={burst_time} onChange={e=>setBurst(Number(e.target.value))} className="w-full p-2 border mt-1" /></label>
      <label>Priority <input type="number" value={priority} onChange={e=>setPriority(Number(e.target.value))} className="w-full p-2 border mt-1" /></label>
      <button className="px-4 py-2 bg-blue-600 text-white rounded mt-2">Add</button>
    </form>
  );
}
