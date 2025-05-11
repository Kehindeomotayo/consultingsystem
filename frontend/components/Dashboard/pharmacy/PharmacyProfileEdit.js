'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';

export default function PharmacyProfileEdit() {
  const [formData, setFormData] = useState({
    pharmacyName: 'Green Pharmacy Ltd',
    email: 'info@greenpharmacy.com',
    phone: '+254712345678',
    address: 'Moi Avenue, Mombasa, Kenya',
    drugCategories: ['Antibiotics', 'Analgesics'], // Default selected categories
  });

  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [avatar, setAvatar] = useState('/images/patient3.jpg');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setSuccess(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const avatarURL = URL.createObjectURL(file);
      setAvatar(avatarURL);
      // TODO: Upload avatar to server
    }
  };

  const handleCategoryChange = (e) => {
    const selectedCategories = Array.from(e.target.selectedOptions, option => option.value);
    setFormData({
      ...formData,
      drugCategories: selectedCategories,
    });
    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', formData);
    setSuccess(true);
    setIsEditing(false);
  };

  return (
    <div className="p-4">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold">Pharmacy Profile</h2>
        <button
          onClick={() => {
            setIsEditing(!isEditing);
            setSuccess(false);
          }}
          className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {/* Avatar Section */}
      <div className="mb-6 relative left-2">
        <div className="relative w-32 h-32">
          <Image
            src={avatar}
            alt="Pharmacy Avatar"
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
              />
            </label>
          )}
        </div>
      </div>

      {/* Form Section */}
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
            name="phone"
            value={formData.phone}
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

        {/* Drug Categories Section */}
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

        {isEditing && (
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
          >
            Save Changes
          </button>
        )}

        {success && (
          <p className="text-green-600 text-sm mt-2">Profile updated successfully!</p>
        )}
      </form>
    </div>
  );
}
