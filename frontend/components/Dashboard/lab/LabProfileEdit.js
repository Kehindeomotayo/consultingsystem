'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';

export default function LabProfileEdit() {
  const userData = useAuthStore((state) => state.user);

  const user = userData?.profile || null;

  const [submitting, setSubmitting] = useState(false);

  
  const [formData, setFormData] = useState({
    labName: '',
    email: '',
    contact: '',
    address: '',
    accreditation: '',
    licenceNumber: '',
    servicesOffered: '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [avatar, setAvatar] = useState('/images/lab-avatar.jpg');

  // Populate form with user data
  useEffect(() => {
    if (user) {
      setFormData({
        labName: user.labName || '',
        email: user.email || '',
        address: user.address || '',
        accreditation: user.accreditation || '',
        contact: user.contact || '',
        licenceNumber: user.licenceNumber || '',
        servicesOffered: user.servicesOffered || '',
      });
      if (user.avatar) {
        setAvatar(user.avatar);
      }
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear messages when editing
    if (successMsg || errorMsg) {
      setSuccessMsg('');
      setErrorMsg('');
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const avatarURL = URL.createObjectURL(file);
      setAvatar(avatarURL);

      const imageData = new FormData();
      imageData.append('avatar', file);
      imageData.append('userId', user.userId);

      try {
        const res = await fetch('/api/upload-avatar', {
          method: 'POST',
          body: imageData,
        });
        if (!res.ok) {
          console.error('Avatar upload failed');
          setErrorMsg('Failed to upload avatar');
        }
      } catch (err) {
        console.error('Upload error:', err);
        setErrorMsg('Avatar upload error');
      }
    }
  };

  const validateForm = () => {
    // Basic validation - expand as needed
    if (!formData.labName.trim()) {
      setErrorMsg('Lab name is required');
      return false;
    }
    if (!formData.email.trim()) {
      setErrorMsg('Email is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (!user?.userId) {
      setErrorMsg('User not authenticated');
      return;
    }

    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await fetch('/api/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          userId: user.userId,                   
        }),
      });

      if (res.ok) {
        setSuccessMsg('Lab profile updated successfully!');
        setIsEditing(false);
      } else {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Failed to update profile');
      }
    } catch (err) {
      console.error('Update error:', err);
      setErrorMsg(err.message || 'Failed to update profile');
    } finally {
      setSubmitting(false);
    }
  };

  
  if (!user) return <p>User not authenticated</p>;

  return (
    <div className="p-4">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">Lab Profile</h2>
        <button
          onClick={() => {
            setIsEditing(!isEditing);
            setSuccessMsg('');
            setErrorMsg('');
          }}
          className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700"
          disabled={submitting}
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Avatar */}
      <div className="mb-6 relative left-2">
        <div className="relative w-32 h-32">
          <Image
            src={avatar}
            alt="Lab Avatar"
            fill
            className="rounded-full object-cover border-4 border-white shadow-lg"
          />
          {isEditing && (
            <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow cursor-pointer">
              <Camera className="w-5 h-5 text-gray-700" />
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
                disabled={submitting}
              />
            </label>
          )}
        </div>
      </div>

      {/* Profile Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-3xl space-y-4"
      >
        <InputField 
          label="Lab Name" 
          name="labName" 
          value={formData.labName} 
          onChange={handleChange} 
          disabled={!isEditing || submitting} 
          required
        />
        <InputField 
          label="Email Address" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          disabled 
        />
        <InputField 
          label="Address" 
          name="address" 
          value={formData.address} 
          onChange={handleChange} 
          disabled={!isEditing || submitting} 
        />
        <InputField 
          label="Accreditation" 
          name="accreditation" 
          value={formData.accreditation} 
          onChange={handleChange} 
          disabled={!isEditing || submitting} 
        />
        <InputField 
          label="License Number" 
          name="licenceNumber" 
          value={formData.licenceNumber} 
          onChange={handleChange} 
          disabled={!isEditing || submitting} 
        />
        <InputField 
          label="Phone Number" 
          name="contact" 
          value={formData.contact} 
          onChange={handleChange} 
          disabled={!isEditing || submitting} 
        />
        <TextAreaField 
          label="Services Offered" 
          name="servicesOffered" 
          value={formData.servicesOffered} 
          onChange={handleChange} 
          disabled={!isEditing || submitting} 
        />

        {isEditing && (
          <button 
            type="submit" 
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
            disabled={submitting}
          >
            {submitting ? 'Saving...' : 'Save Changes'}
          </button>
        )}

        {successMsg && <p className="text-green-600 text-sm mt-2">{successMsg}</p>}
        {errorMsg && <p className="text-red-600 text-sm mt-2">{errorMsg}</p>}
      </form>
    </div>
  );
}

// Reusable Input Component
function InputField({ label, name, value, onChange, disabled, required = false }) {
  return (
    <div>
      <label className="block text-sm font-medium">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <input
        type="text"
        name={name}
        value={value || ''}
        onChange={onChange}
        disabled={disabled}
        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 ${disabled ? 'bg-gray-100' : ''}`}
        required={required && !disabled}
      />
    </div>
  );
}

// Reusable TextArea Component
function TextAreaField({ label, name, value, onChange, disabled }) {
  return (
    <div>
      <label className="block text-sm font-medium">{label}</label>
      <textarea
        name={name}
        value={value || ''}
        onChange={onChange}
        disabled={disabled}
        rows={3}
        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 ${disabled ? 'bg-gray-100' : ''}`}
      />
    </div>
  );
}