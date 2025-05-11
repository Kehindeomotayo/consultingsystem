'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';

export default function DoctorProfileEdit() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState('/images/patient4.jpg');

  const [formData, setFormData] = useState({
    fullName: 'Dr. John Muli',
    mobile: '+254-700123456',
    email: 'john.muli@medmail.com',
    location: 'Nairobi, Kenya',
    gender: 'Male',
    dob: '1982-09-10',
    license: 'KEN-MED-84728',
    specializations: ['General Medicine', 'Cardiology'],
    certifications: ['BLS Certified', 'ACLS Certified'],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL);
      // TODO: Upload image to server
    }
  };

  const handleArrayChange = (type, index, value) => {
    const updated = [...formData[type]];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, [type]: updated }));
  };

  const handleAddItem = (type) => {
    setFormData((prev) => ({
      ...prev,
      [type]: [...prev[type], ''],
    }));
  };

  const handleRemoveItem = (type, index) => {
    const updated = [...formData[type]];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, [type]: updated }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Doctor Data:', formData);
    setIsEditing(false);
  };

  return (
    <div className="p-4">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">Doctor Profile</h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Avatar Section */}
      <div className="flex justify-center mb-6 relative">
        <div className="relative w-32 h-32">
          <Image
            src={profileImage}
            alt="Doctor Avatar"
            fill
            className="rounded-full object-cover border-4 border-white shadow-lg"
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

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-4 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          {['fullName', 'mobile', 'email', 'location', 'license'].map((field) => (
            <div key={field}>
              <label className="block font-medium capitalize">
                {field === 'license' ? 'License Number' : field.replace(/([A-Z])/g, ' $1')}
              </label>
              <input
                type={field === 'email' ? 'email' : 'text'}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full mt-1 p-2 border rounded-md"
              />
            </div>
          ))}
          <div>
            <label className="block font-medium">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full mt-1 p-2 border rounded-md"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block font-medium">Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full mt-1 p-2 border rounded-md"
            />
          </div>
        </div>

        {/* Specializations */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Specializations</h4>
          {formData.specializations.map((spec, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={spec}
                onChange={(e) => handleArrayChange('specializations', index, e.target.value)}
                disabled={!isEditing}
                className="w-full p-2 border rounded-md"
              />
              {isEditing && (
                <button
                  type="button"
                  onClick={() => handleRemoveItem('specializations', index)}
                  className="text-red-500"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              type="button"
              onClick={() => handleAddItem('specializations')}
              className="text-blue-600 mt-1 text-sm"
            >
              + Add Specialization
            </button>
          )}
        </div>

        {/* Certifications */}
        <div>
          <h4 className="text-lg font-semibold mb-2">Certifications</h4>
          {formData.certifications.map((cert, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={cert}
                onChange={(e) => handleArrayChange('certifications', index, e.target.value)}
                disabled={!isEditing}
                className="w-full p-2 border rounded-md"
              />
              {isEditing && (
                <button
                  type="button"
                  onClick={() => handleRemoveItem('certifications', index)}
                  className="text-red-500"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          {isEditing && (
            <button
              type="button"
              onClick={() => handleAddItem('certifications')}
              className="text-blue-600 mt-1 text-sm"
            >
              + Add Certification
            </button>
          )}
        </div>

        {isEditing && (
          <div className="pt-4">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
            >
              Save Changes
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
