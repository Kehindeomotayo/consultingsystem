'use client';

import { useState } from 'react';

export default function EmergencyGuidanceModal({ show, onConfirm }) {
  const [confirmed, setConfirmed] = useState(false);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="bg-white max-w-3xl p-6 rounded-lg shadow-lg overflow-y-auto max-h-[90vh]">
        <h2 className="text-xl font-semibold text-red-600 mb-4">⚠️ When Not to Use This Service</h2>
        <p className="mb-2">
          You should <strong>not use this service</strong> and should call <strong>999</strong> or attend Accident & Emergency (A&E) if you (or the person you are submitting a request for) has a life-threatening emergency, such as:
        </p>

        <ul className="list-disc pl-6 space-y-1 mb-4 text-sm">
          <li>Signs of a heart attack – Chest pain, pressure, heaviness, or tightness.</li>
          <li>Signs of a stroke – Face drooping, arm weakness, or speech difficulty.</li>
          <li>Seizure (fit) – Uncontrolled shaking or unconsciousness.</li>
          <li>Choking – On liquids or solids currently.</li>
          <li>Suicide attempt – Taking something harmful or self-harming.</li>
          <li>Severe difficulty breathing – Gasping, grunting, or ribcage sucking in.</li>
          <li>Unable to stay awake – Eyes closing involuntarily.</li>
          <li>Blue, grey, pale, or blotchy skin, tongue, or lips.</li>
          <li>Limp and floppy – Head falls in any direction.</li>
          <li>Heavy bleeding – Continuous or pooling.</li>
          <li>Severe injuries – From major accidents or assault.</li>
          <li>Sudden, rapid swelling – Of lips, throat, or tongue.</li>
          <li>Sudden confusion – Agitation, disorientation, or inability to recall name/age.</li>
        </ul>

        <div className="mt-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              className="form-checkbox"
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            <span>I confirm that none of the above emergency symptoms apply to me.</span>
          </label>
        </div>

        <button
          onClick={() => confirmed && onConfirm()}
          disabled={!confirmed}
          className={`mt-4 px-6 py-2 rounded text-white ${
            confirmed ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          Proceed with Consultation
        </button>
      </div>
    </div>
  );
}
