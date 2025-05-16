'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';
import { useAuthContext } from '@/context/AuthContext';
import Input from '@/components/Common/Input';
import Select from '@/components/Common/Select';

export default function DoctorProfileEdit() {
  const { user } = useAuthContext();

  const [formData, setFormData] = useState({
    userId: '',
    uuid: '',
    role: '',
    firstName: '',
    middleName: '',
    lastName: '',
    phone: '',
    email: '',
    gender: '',
    dateOfBirth: '',
    license: '',
    specializations: [''],
    certifications: [''],
    location: '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState('/images/doctor1.jpg');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        userId: user.userId || '',
        uuid: user.id || '',
        role: user.role || '',
        firstName: user.firstName || '',
        middleName: user.middleName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        email: user.email || '',
        gender: user.gender || '',
        dateOfBirth: user.dateOfBirth?.slice(0, 10) || '',
        license: user.license || '',
        specializations: user.specializations || [''],
        certifications: user.certifications || [''],
        location: user.location || '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (type, index, value) => {
    const updated = [...formData[type]];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, [type]: updated }));
  };

  const handleAddItem = (type) => {
    setFormData((prev) => ({ ...prev, [type]: [...prev[type], ''] }));
  };

  const handleRemoveItem = (type, index) => {
    const updated = [...formData[type]];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, [type]: updated }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL);
      // TODO: Upload to server
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await fetch('/api/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccessMsg('Doctor profile updated successfully.');
        setIsEditing(false);
      } else {
        const data = await res.json();
        throw new Error(data.message || 'Update failed.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSuccessMsg('');
        setErrorMsg('');
      }, 4000);
    }
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Doctor Profile</h2>
        <button
          onClick={() => setIsEditing((prev) => !prev)}
          className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Avatar */}
      <div className="flex justify-center mb-6">
        <div className="relative w-32 h-32">
          <Image
            src={profileImage}
            alt="Doctor Avatar"
            fill
            className="rounded-full object-cover border-4 border-white shadow"
          />
          {isEditing && (
            <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow cursor-pointer">
              <Camera className="w-5 h-5 text-gray-700" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input name="firstName" label="First Name" value={formData.firstName} onChange={handleChange} disabled={!isEditing} />
          <Input name="middleName" label="Middle Name" value={formData.middleName} onChange={handleChange} disabled={!isEditing} />
          <Input name="lastName" label="Last Name" value={formData.lastName} onChange={handleChange} disabled={!isEditing} />
          <Input name="phone" label="Phone" value={formData.phone} onChange={handleChange} disabled={!isEditing} />
          <Input name="email" label="Email" value={formData.email} onChange={handleChange} disabled={!isEditing} type="email" />
          <Select name="gender" label="Gender" value={formData.gender} onChange={handleChange} disabled={!isEditing} options={['male', 'female', 'Other']} />
          <Input name="dateOfBirth" label="Date of Birth" value={formData.dateOfBirth} onChange={handleChange} disabled={!isEditing} type="date" />
          <Input name="license" label="License Number" value={formData.license} onChange={handleChange} disabled={!isEditing} />
          <Input name="location" label="Location" value={formData.location} onChange={handleChange} disabled={!isEditing} />
        </div>

        {/* Specializations */}
        <div>
          <h4 className="text-lg font-semibold">Specializations</h4>
          {formData.specializations.map((item, idx) => (
            <div key={idx} className="flex gap-2 my-2">
              <input
                type="text"
                value={item}
                onChange={(e) => handleArrayChange('specializations', idx, e.target.value)}
                disabled={!isEditing}
                className="w-full p-2 border rounded-md"
              />
              {isEditing && (
                <button type="button" onClick={() => handleRemoveItem('specializations', idx)} className="text-red-500">✕</button>
              )}
            </div>
          ))}
          {isEditing && (
            <button type="button" onClick={() => handleAddItem('specializations')} className="text-blue-600 mt-1 text-sm">+ Add Specialization</button>
          )}
        </div>

        {/* Certifications */}
        <div>
          <h4 className="text-lg font-semibold">Certifications</h4>
          {formData.certifications.map((item, idx) => (
            <div key={idx} className="flex gap-2 my-2">
              <input
                type="text"
                value={item}
                onChange={(e) => handleArrayChange('certifications', idx, e.target.value)}
                disabled={!isEditing}
                className="w-full p-2 border rounded-md"
              />
              {isEditing && (
                <button type="button" onClick={() => handleRemoveItem('certifications', idx)} className="text-red-500">✕</button>
              )}
            </div>
          ))}
          {isEditing && (
            <button type="button" onClick={() => handleAddItem('certifications')} className="text-blue-600 mt-1 text-sm">+ Add Certification</button>
          )}
        </div>

        {/* Status Messages */}
        {successMsg && <p className="text-green-600">{successMsg}</p>}
        {errorMsg && <p className="text-red-600">{errorMsg}</p>}

        {/* Submit */}
        {isEditing && (
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        )}
      </form>
    </div>
  );
}
