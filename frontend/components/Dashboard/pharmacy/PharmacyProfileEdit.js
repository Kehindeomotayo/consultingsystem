'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useUpdateProfile } from '@/hooks/useUpdateProfile';
import FileUpload from '@/components/Common/FileUpload';

export default function PharmacyProfileEdit() {
  const userData = useAuthStore((state) => state.user);

  const user = userData?.profile || null;

  const { mutate: updateProfile, isLoading, isError, error } = useUpdateProfile()

  const [formData, setFormData] = useState({
    userId: '',
    pharmacyName: '',
    email: '',
    contact: '',
    address: '',
    drugCategories: [],
    licenseNumber: '',
    verificationDocuments: '',
  });

  const [avatar, setAvatar] = useState('/images/patient3.jpg');
  const [avatarFile, setAvatarFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormData({
        pharmacyName: user.pharmacyName || '',
        email: user.email || '',
        contact: user.contact || '',
        address: user.address || '',
        drugCategories: user.drugCategories || [],
        licenseNumber: user.licenseNumber || '',
        verificationDocuments: user.verificationDocuments || '',
      });

      setAvatar(user.avatar || '/images/patient3.jpg');
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSuccessMsg('');
    setErrorMsg('');
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
      setAvatarFile(file); // Store file for future upload
    }
  };

  const handleCategoryChange = (e) => {
    const selectedCategories = Array.from(e.target.selectedOptions, option => option.value);
    setFormData({ ...formData, drugCategories: selectedCategories });
    setSuccessMsg('');
    setErrorMsg('');
  };

  const validateForm = () => {
    const errors = {};
    const requiredFields = [
      'pharmacyName', 'licenseNumber', 'contact', 'email',
      'address'
    ];

    requiredFields.forEach(field => {
      if (!formData[field]?.trim()) {
        errors[field] = 'This field is required';
      }
    });

    // Validate email format
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.userId) {
      setErrorMsg('User not authenticated.');
      return;
    }

    if (!validateForm()) {
      return;
    }


    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');

    updateProfile(formData, {
      onSuccess: () => {
        setSubmitting(false);
        setIsEditing(false);
        setSuccessMsg('Profile updated successfully.');
      }
    })
  };

  // if (loading) return <div className="p-6">Loading...</div>;
  if (!user) return <div className="p-6 text-red-500">User not authenticated.</div>;

  return (
    <div className="p-4">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">Pharmacy Profile</h2>
        <button
          onClick={() => {
            setIsEditing(!isEditing);
            setSuccessMsg('');
            setErrorMsg('');
          }}
          className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Avatar */}
      <div className="mb-6 relative left-2">
        <div className="relative w-32 h-32">
          <img
            src={avatar}
            alt="Pharmacy Avatar"
            fill
            className="rounded-full object-cover border-4 border-white shadow-lg"
          />
          {isEditing && (
            <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow cursor-pointer">
              <Camera className="w-5 h-5 text-gray-700" />
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
            </label>
          )}
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-3xl space-y-4"
      >
        <div>
          <label className="block text-sm font-medium">Pharmacy Name</label>
          <input
            type="text"
            name="pharmacyName"
            value={formData.pharmacyName}
            onChange={handleChange}
            disabled={!isEditing}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">License Number</label>
          <input
            type="text"
            name="licenseNumber"
            value={formData.licenseNumber}
            onChange={handleChange}
            disabled={!isEditing}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Phone Number</label>
          <input
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            disabled={!isEditing}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            disabled={!isEditing}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Drug Categories</label>
          <select
            name="drugCategories"
            multiple
            value={formData.drugCategories}
            onChange={handleCategoryChange}
            disabled={!isEditing}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          >
            <option value="Antibiotics">Antibiotics</option>
            <option value="Analgesics">Analgesics</option>
            <option value="Chronic Illness Meds">Chronic Illness Meds</option>
            <option value="Vitamins & Supplements">Vitamins & Supplements</option>
          </select>
        </div>

        <FileUpload label="Verification Document" name="VerificationDocuments" value={formData.verificationDocuments} onChange={(url) => setFormData(prev => ({ ...prev, verificationDocuments: url }))} disabled={!isEditing} accept=".pdf,.doc,.docx" />

        {isEditing && (
          <button
            type="submit"
            disabled={submitting}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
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
