'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';
import { useAuthContext } from "@/context/AuthContext";
import Input from '@/components/Common/Input';
import Select from '@/components/Common/Select';

export default function PatientProfileEdit() {
  const { user } = useAuthContext();

  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    phone: '',
    email: '',
    gender: '',
    dateOfBirth: '',
    bloodType: '',
    height: '',
    weight: '',
    address: '',
    allergies: '',
    medicalHistory: '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState('/images/patient1.jpg');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setFormData({
          firstName: user.firstName || '',
          middleName: user.middleName || '',
          lastName: user.lastName || '',
          phone: user.phone || '',
          email: user?.email || '',
          gender: user.gender || '',
          dateOfBirth: user.dateOfBirth?.slice(0, 10) || '',
          bloodType: user.bloodType || '',
          height: user.height || '',
          weight: user.weight || '',
          address: user.address || '',
          allergies: user.allergies || '',
          medicalHistory: user.medicalHistory || '',
        });
      } catch (err) {
        console.error('Failed to fetch profile:', err);
      }
    };

    if (user) fetchProfile();
  }, [user]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      setIsEditing(false);
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Patient Profile</h2>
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
            alt="Profile Avatar"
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

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-md p-6 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} disabled={!isEditing} />
          <Input label="Middle Name" name="middleName" value={formData.middleName} onChange={handleChange} disabled={!isEditing} />
          <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} disabled={!isEditing} />
          <Input label="Mobile" name="phone" value={formData.phone} onChange={handleChange} disabled={!isEditing} />
          <Input label="Email" name="email" value={formData.email} onChange={handleChange} disabled />
          <Select label="Gender" name="gender" value={formData.gender} onChange={handleChange} disabled={!isEditing} options={['Male', 'Female', 'Other']} />
          <Input label="Date of Birth" type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} disabled={!isEditing} />
          <Input label="Blood Type" name="bloodType" value={formData.bloodType} onChange={handleChange} disabled={!isEditing} />
          <Input label="Height (cm)" name="height" value={formData.height} onChange={handleChange} disabled={!isEditing} />
          <Input label="Weight (kg)" name="weight" value={formData.weight} onChange={handleChange} disabled={!isEditing} />
          <Input label="Address" name="address" value={formData.address} onChange={handleChange} disabled={!isEditing} />

          {/* Allergies TextArea */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <label className="block mb-1 text-sm font-medium text-gray-700">Allergies</label>
            <textarea
              name="allergies"
              value={formData.allergies}
              onChange={handleChange}
              disabled={!isEditing}
              rows={3}
              className={`w-full border rounded-md px-3 py-2 text-sm ${
                isEditing ? 'bg-white border-gray-300' : 'bg-gray-100 border-gray-200'
              }`}
              placeholder="E.g., Penicillin, peanuts, pollen..."
            />
          </div>

          {/* Medical History TextArea */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3">
            <label className="block mb-1 text-sm font-medium text-gray-700">Medical History</label>
            <textarea
              name="medicalHistory"
              value={formData.medicalHistory}
              onChange={handleChange}
              disabled={!isEditing}
              rows={4}
              className={`w-full border rounded-md px-3 py-2 text-sm ${
                isEditing ? 'bg-white border-gray-300' : 'bg-gray-100 border-gray-200'
              }`}
              placeholder="E.g., Diabetes, hypertension, surgeries..."
            />
          </div>
        </div>

        {isEditing && (
          <div className="pt-4">
            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
              Save Changes
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
