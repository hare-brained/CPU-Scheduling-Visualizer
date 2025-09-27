import React, { useEffect, useState } from 'react';
import API from '../api';
import SessionForm from '../components/SessionForm';
import { Link } from 'react-router-dom';

export default function SessionsList() {
  const [sessions, setSessions] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const { data } = await API.get('/sessions');
    setSessions(data);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm('Delete session?')) return;
    await API.delete(`/sessions/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex gap-6">
        <div className="w-1/3">
          <h2 className="text-xl mb-2">Create session</h2>
          <SessionForm onSaved={() => { load(); setEditing(null); }} initial={editing} />
        </div>

        <div className="flex-1">
          <h2 className="text-xl mb-2">Sessions</h2>
          <table className="w-full border-collapse border border-gray-300 bg-white rounded shadow mt-3 text-center">
            <thead className="bg-slate-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2">ID</th>
                <th className="border border-gray-300 px-4 py-2">Name</th>
                <th className="border border-gray-300 px-4 py-2">Alg</th>
                <th className="border border-gray-300 px-4 py-2">Quantum</th>
                <th className="border border-gray-300 px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map(s => (
                <tr key={s.session_id} className="border-t">
                  <td className="border border-gray-300 px-4 py-2">{s.session_id}</td>
                  <td className="border border-gray-300 px-4 py-2">{s.name}</td>
                  <td className="border border-gray-300 px-4 py-2">{s.algorithm}</td>
                  <td className="border border-gray-300 px-4 py-2">{s.time_quantum}</td>
                  <td className="border border-gray-300 px-4 py-2 space-x-2">
                    <Link to={`/sessions/${s.session_id}`} className="text-blue-600 hover:underline">Open</Link>
                    <button onClick={() => { setEditing(s); }} className="text-yellow-600 hover:underline">Edit</button>
                    <button onClick={() => remove(s.session_id)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}