import React, { useEffect, useState } from 'react';
import API from '../api';
import { useParams, Link } from 'react-router-dom';
import Gantt from '../components/Gantt';

export default function ResultView() {
  const { id } = useParams();
  const [schedule, setSchedule] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    API.get(`/results/${id}`).then(res => {
      setResult(res.data);
    }).catch(() => {});
    API.get(`/results/${id}/schedule`).then(res => setSchedule(res.data));
    API.get(`/results/${id}/metrics`).then(res => setMetrics(res.data));
  }, [id]);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl">Result {id}</h2>
        <Link to="/" className="text-blue-600">Back to Sessions</Link>
      </div>

      <div className="bg-white p-8 rounded shadow">
        <h3 className="mb-2">Gantt Chart</h3>
        <Gantt schedule={schedule} />
      </div>

      <div className="bg-white p-4 rounded shadow mt-4">
        <h3 className="mb-2">Metrics</h3>
        <table className="w-full mt-2 border-collapse border border-gray-300 text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 px-4 py-2">Pid</th>
              <th className="border border-gray-300 px-4 py-2">Completion</th>
              <th className="border border-gray-300 px-4 py-2">Waiting</th>
              <th className="border border-gray-300 px-4 py-2">TAT</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map(m => (
              <tr key={m.metric_id} className="border-t">
                <td className="border border-gray-300 px-4 py-2">{m.process_id}</td>
                <td className="border border-gray-300 px-4 py-2">{m.completion_time}</td>
                <td className="border border-gray-300 px-4 py-2">{m.waiting_time}</td>
                <td className="border border-gray-300 px-4 py-2">{m.TAT}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}