import {
    FileText,
    FlaskConical,
    Upload,
    UserPlus,
    MessageCircle
  } from 'lucide-react';
  
  export default function QuickActions() {
    const actions = [
      { label: 'Write Prescription', icon: FileText },
      { label: 'Recommend a Test', icon: FlaskConical },
      { label: 'Upload Notes', icon: Upload },
      { label: 'Refer to Specialist', icon: UserPlus },
      { label: 'Message a Patient', icon: MessageCircle },
    ];
  
    return (
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          {actions.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className="flex items-center gap-2 bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 transition text-sm"
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>
    );
  }
  