'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function TestResultsSection() {
  const user = useAuthStore((state) => state.user);
  const labId = user?.id;

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTest, setActiveTest] = useState(null);
  const [status, setStatus] = useState('');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState(null);
  const [noteOnly, setNoteOnly] = useState(false);

  // Fetch tests for the current lab
  useEffect(() => {
    const fetchLabTests = async () => {
      if (!labId) return;

      try {
        const res = await fetch(`/api/lab-tests/lab?labId=${labId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to fetch lab tests');

        const parsed = data.map((entry) => ({
          ...entry,
          tests: entry.tests.map((t) => {
            try {
              return typeof t === 'string' ? JSON.parse(t) : t;
            } catch {
              return { name: 'Invalid', reason: '' };
            }
          }),
        }));

        setResults(parsed);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLabTests();
  }, [labId]);

  const handleSubmit = async () => {
    const formData = new FormData();
    if (!noteOnly) {
      formData.append('status', status);
      if (file) formData.append('file', file);
    }
    formData.append('notes', notes);

    try {
      const res = await fetch(`/api/lab-tests/${activeTest.id}`, {
        method: 'PUT',
        body: formData,
      });

      if (!res.ok) throw new Error('Failed to update test');

      const updated = await res.json();
      setResults((prev) =>
        prev.map((test) => (test.id === updated.id ? updated : test))
      );

      setActiveTest(null);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Recent Lab Test Orders</h2>

      {loading ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : results.length === 0 ? (
        <p className="text-sm text-gray-600">No lab tests found.</p>
      ) : (
        <div className="space-y-4">
          {results.map((result) => (
            <div
              key={result.id}
              className="p-4 bg-gray-50 rounded-xl border shadow-sm flex justify-between items-start"
            >
              <div>
                <p className="font-medium text-gray-800">
                  <span className="text-gray-500">Patient ID:</span> {result.patientId}
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  <span className="font-medium">Tests:</span>{' '}
                  {result.tests.map((t) => t.name).join(', ')}
                </p>
                {result.notes && (
                  <p className="text-sm mt-1 text-gray-600 italic">
                    <span className="font-medium">Notes:</span> {result.notes}
                  </p>
                )}
              </div>
              <div className="flex flex-col items-end gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${result.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : result.status === 'in-progress'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                >
                  {result.status}
                </span>

                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setActiveTest(result);
                          setStatus(result.status);
                          setNotes(result.notes || '');
                          setFile(null);
                          setNoteOnly(false);
                        }}
                      >
                        Update
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-white rounded-xl shadow-lg p-6">

                      <DialogHeader>
                        <DialogTitle>Update Lab Test</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <label className="block text-sm font-medium text-gray-700">
                          Status:
                          <select
                            className="w-full mt-1 border rounded px-3 py-2 text-sm"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                          </select>
                        </label>

                        <label className="block text-sm font-medium text-gray-700">
                          Upload Result File:
                          <Input
                            type="file"
                            className="mt-1"
                            onChange={(e) => setFile(e.target.files[0])}
                          />
                        </label>

                        <label className="block text-sm font-medium text-gray-700">
                          Notes:
                          <Textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Add lab remarks..."
                            className="mt-1"
                          />
                        </label>
                      </div>

                      <DialogFooter className="mt-4">
                        <DialogClose asChild>
                          <Button variant="ghost">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSubmit}>Save Changes</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setActiveTest(result);
                          setNotes(result.notes || '');
                          setNoteOnly(true);
                        }}
                      >
                        Add Notes
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-white rounded-xl shadow-lg p-6">

                      <DialogHeader>
                        <DialogTitle>Add Notes to Lab Test</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <Textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Write your lab notes here..."
                        />
                      </div>
                      <DialogFooter className="mt-4">
                        <DialogClose asChild>
                          <Button variant="ghost">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSubmit}>Save Note</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
