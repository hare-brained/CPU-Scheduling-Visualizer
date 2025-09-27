import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SessionsList from './pages/SessionsList';
import SessionDetail from './pages/SessionDetail';
import ResultView from './pages/ResultView';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">CPU Scheduler</h1>
          <nav className="mt-2 space-x-4">
            <Link to="/" className="text-blue-600">Sessions</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<SessionsList />} />
            <Route path="/sessions/:id" element={<SessionDetail />} />
            <Route path="/results/:id" element={<ResultView />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
