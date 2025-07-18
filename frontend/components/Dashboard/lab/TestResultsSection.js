'use client';

import { useEffect, useState, useCallback } from 'react';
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
import { TestTube2 } from 'lucide-react';
import { set } from 'date-fns';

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
  const [fileInfo, setFileInfo] = useState({ key: '', url: '' });
  const [noteOnly, setNoteOnly] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const fetchLabTests = async () => {
      if (!labId) return;

      try {
        const res = await fetch(`/api/lab-tests/lab/${labId}`);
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
    if (!activeTest) return;

    const formData = new FormData();
    if (!noteOnly) {
      formData.append('status', status || 'pending');
      if (file) formData.append('file', file);
    }
    formData.append('notes', notes);

    try {
      const res = await fetch(`/api/lab-tests/update/${activeTest.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          status,
          notes,
          file
        }),
        credentials: 'include',
      });

      if (res.status === 401) {
        window.location.href = '/login';
        throw new Error('Please login again');
      }

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to update test');
      }

      const updated = await res.json();
      const normalized = {
        ...updated,
        tests: updated.tests.map((t) => {
          try {
            return typeof t === 'string' ? JSON.parse(t) : t;
          } catch {
            return { name: 'Invalid', reason: '' };
          }
        }),
      };

      setResults((prev) => prev.map((test) => (test.id === updated.id ? normalized : test)));
      setActiveTest(null);
      setNotes('');
      setFile(null);
      setFileInfo({ key: '', url: '' });
      setFeedback('Test updated successfully');
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    }
  };

  const handleFileChange = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setError('');
      setFeedback('');

      // Step 1: Get signed URL
      const signUrlRes = await fetch('/api/profiles/uploads/sign-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
          folder: 'lab-results'
        }),
        credentials: 'include'
      });

      if (!signUrlRes.ok) throw new Error('Failed to get signed URL');
      const { uploadUrl, key, fileUrl } = await signUrlRes.json();

      // Step 2: Upload to S3
      const s3Res = await fetch(uploadUrl, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': file.type,
        },
        credentials: 'include'
      });

      if (!s3Res.ok) throw new Error('Failed to upload file to S3');

      setFile(fileUrl);
      setFileInfo({ key, url: fileUrl });
      setFeedback('File uploaded successfully');
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.message || 'Failed to upload file');
      setFileInfo({ key: '', url: '' });
    } finally {
      setIsUploading(false);
    }
  }, []);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Recent Lab Test Orders</h2>

      {loading ? (
        <p className="text-sm text-gray-500">Loading...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : results.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center text-gray-500 mt-20">
          <TestTube2 className="w-12 h-12 mb-3 text-gray-400" />
          <p className="text-md font-semibold">No lab tests found</p>
          <p className="text-sm text-gray-400 max-w-sm">
            Your lab hasn&rsquo;t received any test orders yet. They&rsquo;ll appear here when a doctor submits one.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((result) => (
            <div
              key={result.id}
              className="p-4 bg-gray-50 rounded-xl border shadow-sm flex justify-between items-start gap-6"
            >
              <div className="space-y-2">
                <div>
                  <p className="text-sm text-gray-500 font-semibold uppercase">Patient</p>
                  <p className="text-base text-gray-800">
                    {result.patientProfile
                      ? `${result.patientProfile.firstName} ${result.patientProfile.lastName}`
                      : result.patientId}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 font-semibold uppercase">Doctor</p>
                  <p className="text-base text-gray-800">
                    {result.doctorProfile
                      ? `${result.doctorProfile.firstName} ${result.doctorProfile.lastName}`
                      : result.doctorId}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 font-semibold uppercase">Lab</p>
                  <p className="text-base text-gray-800">
                    {result.labProfile?.labName || result.labId}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 font-semibold uppercase">Tests</p>
                  <p className="text-base text-gray-800">
                    {result.tests.map((t) => t.name).join(', ')}
                  </p>
                </div>

                {result.notes && (
                  <div>
                    <p className="text-sm text-gray-500 font-semibold uppercase">Notes</p>
                    <p className="text-sm text-gray-700 whitespace-pre-line">{result.notes}</p>
                  </div>
                )}

                {result.resultFile && (
                  <div>
                    <p className="text-sm text-gray-500 font-semibold uppercase">Result File</p>
                    <a
                      href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/uploads/results/${result.resultFile.split('/').pop()}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      View Result
                    </a>
                  </div>
                )}

              </div>

              <div className="flex flex-col items-end gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${result.status === 'completed'
                    ? 'bg-green-100 text-green-700'
                    : result.status === 'in_progress'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-yellow-100 text-yellow-700'
                    }`}
                >
                  {result.status.replace('_', ' ')}
                </span>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setActiveTest(result);
                        setStatus(result.status || 'pending');
                        setNotes(result.notes || '');
                        setFile(null);
                        setNoteOnly(false);
                        setFeedback('');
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
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </label>

                      <label className="block text-sm font-medium text-gray-700">
                        Upload Result File:
                        <Input
                          type="file"
                          className="mt-1"
                          onChange={handleFileChange}
                        />
                        {isUploading && (
                          <p className="text-sm text-gray-500 mt-1">Uploading file...</p>
                        )}
                        {fileInfo.url && !isUploading && (
                          <div className="mt-2">
                            <p className="text-sm text-green-600">File uploaded successfully</p>
                            <a
                              href={fileInfo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-600 hover:underline"
                            >
                              Preview uploaded file
                            </a>
                          </div>
                        )}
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

                      {feedback && (
                        <p className={`text-sm mt-2 ${feedback.startsWith('Error') ? 'text-red-600' : 'text-green-600'}`}>{feedback}</p>
                      )}
                    </div>

                    <DialogFooter className="mt-4">
                      <DialogClose asChild>
                        <Button variant="ghost">Cancel</Button>
                      </DialogClose>
                      <Button onClick={handleSubmit}>Save Changes</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
