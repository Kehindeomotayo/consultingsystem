'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { authFetch } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';
import { toast } from '@/hooks/useToast';

export default function LabTestModal({ patientId, patientName, children }) {
  const user = useAuthStore((state) => state.user);
  const [tests, setTests] = useState([{ name: '', reason: '' }]);
  const [isOpen, setIsOpen] = useState(false);
  const [labs, setLabs] = useState([]);
  const [selectedLab, setSelectedLab] = useState('');

  useEffect(() => {
    if (isOpen) {
      authFetch('/api/labs')
        .then((res) => setLabs(res))
        .catch((err) => console.error('Failed to fetch labs', err));
    }
  }, [isOpen]);

  const addTest = () => {
    setTests((prev) => [...prev, { name: '', reason: '' }]);
  };

  const updateTest = (i, key, value) => {
    const updated = [...tests];
    updated[i][key] = value;
    setTests(updated);
  };

  const removeTest = (i) => {
    setTests(tests.filter((_, index) => index !== i));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await authFetch('/api/lab-tests', {
        method: 'POST',
        body: JSON.stringify({
          patientId,
          doctorId: user.id,
          labId: selectedLab,
          tests,
        }),
      });
      toast('Lab test suggested successfully');
      setTests([{ name: '', reason: '' }]);
      setSelectedLab('');
      setIsOpen(false);
    } catch (err) {
      alert('Error submitting lab test: ' + err.message);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-gray-50">
        <DialogHeader>
          <DialogTitle>Suggest Lab Tests</DialogTitle>
          <DialogDescription>
            Add lab tests and select a lab for patient: {patientName}.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Select Lab</label>
            <select
              required
              value={selectedLab}
              onChange={(e) => setSelectedLab(e.target.value)}
              className="w-full p-2 border rounded"
            >
              <option value="" disabled>Select a lab...</option>
              {labs.map((lab) => (
                <option key={lab.id} value={lab.userId}>
                  {lab.labName} - {lab.address}
                </option>
              ))}
            </select>
          </div>

          {tests.map((test, index) => (
            <div key={index} className="grid grid-cols-12 gap-3 items-center mb-2">
              <input
                className="col-span-5 p-2 border rounded"
                type="text"
                placeholder="Test name"
                value={test.name}
                onChange={(e) => updateTest(index, 'name', e.target.value)}
                required
              />
              <input
                className="col-span-6 p-2 border rounded"
                type="text"
                placeholder="Reason / Notes"
                value={test.reason}
                onChange={(e) => updateTest(index, 'reason', e.target.value)}
              />
              <button
                type="button"
                className="text-red-500 hover:text-red-700 col-span-1"
                onClick={() => removeTest(index)}
              >
                <X size={16} />
              </button>
            </div>
          ))}

          <Button type="button" variant="secondary" size="sm" onClick={addTest} className="mt-2">
            Add Lab Test
          </Button>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" className="cursor-pointer">
              Submit Request
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
