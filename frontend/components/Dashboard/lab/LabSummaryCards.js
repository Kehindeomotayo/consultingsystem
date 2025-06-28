'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';

export default function LabSummaryCards() {
  const user = useAuthStore((state) => state.user);
  const labId = user?.id;

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      if (!labId) return;

      try {
        const res = await fetch(`/api/lab-tests/stats/lab/${labId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch lab stats');

        setStats({
          total: data.total || 0,
          pending: data.pending || 0,
          completed: data.completed || 0,
        });
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [labId]);

  const colors = ['bg-blue-500', 'bg-yellow-500', 'bg-green-500'];
  const labels = [
    { key: 'total', label: 'Total Tests' },
    { key: 'pending', label: 'Pending Results' },
    { key: 'completed', label: 'Completed Tests' },
  ];

  if (loading) {
    return <p className="text-sm text-gray-500">Loading lab stats...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-500">Error: {error}</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {labels.map((item, index) => (
        <div
          key={item.key}
          className={`text-white rounded-lg shadow p-4 ${colors[index % colors.length]}`}
        >
          <h3 className="text-sm opacity-80">{item.label}</h3>
          <p className="text-2xl font-bold">{stats[item.key]}</p>
        </div>
      ))}
    </div>
  );
}
