import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../api';
import ProcessForm from '../components/ProcessForm';

export default function SessionDetail() {
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const [processes, setProcesses] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    const { data } = await API.get(`/sessions/${id}`);
    setSession(data);
    const procs = await API.get(`/sessions/${id}/processes`);
    setProcesses(procs.data);
  };
  useEffect(() => { load(); }, [id]);

  const run = async (e) => {
    e.preventDefault();
    const payload = { algorithm: session.algorithm, time_quantum: session.time_quantum };
    const { data } = await API.post(`/results/sessions/${id}`, payload);
    navigate(`/results/${data.result_id}`);
  };

  const removeProcess = async (pid) => {
    if (!confirm('delete process?')) return;
    await API.delete(`/processes/${pid}`);
    load();
  };

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl mb-2">Session: {session?.name}</h2>
          <div className="mb-3">
            <strong>Algorithm:</strong> {session?.algorithm} {session?.time_quantum ? `(quantum ${session.time_quantum})` : ''}
          </div>
          <h3 className="text-lg mb-2">Processes</h3>
          <table className="w-full border-collapse border border-gray-300 text-center">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2">ID</th>
                <th className="border border-gray-300 px-4 py-2">Arr</th>
                <th className="border border-gray-300 px-4 py-2">Burst</th>
                <th className="border border-gray-300 px-4 py-2">Priority</th>
                <th className="border border-gray-300 px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {processes.map(p => (
                <tr key={p.pid} className="border-t">
                  <td className="border border-gray-300 px-4 py-2">{p.pid}</td>
                  <td className="border border-gray-300 px-4 py-2">{p.arr_time}</td>
                  <td className="border border-gray-300 px-4 py-2">{p.burst_time}</td>
                  <td className="border border-gray-300 px-4 py-2">{p.priority}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <button onClick={() => removeProcess(p.pid)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4">
            <button onClick={run} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition">Run Scheduling</button>
            <Link to="/" className="ml-4 text-blue-600 hover:underline">Back</Link>
          </div>
        </div>
      </div>

      <div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-lg mb-2">Add Process</h3>
          <ProcessForm sessionId={id} onSaved={() => load()} />
        </div>
      </div>
    </div>
  );
}